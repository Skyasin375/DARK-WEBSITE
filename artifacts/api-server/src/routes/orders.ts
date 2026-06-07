import { Router } from "express";
import { eq, and, sql } from "drizzle-orm";
import { db, ordersTable, panelKeysTable, panelPlansTable, panelsTable, usersTable, transactionsTable } from "@workspace/db";
import { requireAuth, AuthRequest } from "../middlewares/auth";

const router = Router();

router.get("/orders", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const orders = await db.select().from(ordersTable).where(eq(ordersTable.userId, req.user!.id)).orderBy(sql`${ordersTable.createdAt} DESC`);
  res.json(orders.map(o => ({
    id: o.id,
    userId: o.userId,
    panelId: o.panelId,
    panelName: o.panelName,
    keyValue: o.keyValue,
    durationDays: o.durationDays,
    amount: parseFloat(o.amount),
    status: o.status,
    createdAt: o.createdAt.toISOString(),
  })));
});

router.post("/orders/buy", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const { planId } = req.body;
  if (!planId) {
    res.status(400).json({ error: "planId is required" });
    return;
  }

  const [plan] = await db.select().from(panelPlansTable).where(eq(panelPlansTable.id, planId));
  if (!plan) {
    res.status(400).json({ error: "Plan not found" });
    return;
  }

  const [panel] = await db.select().from(panelsTable).where(and(eq(panelsTable.id, plan.panelId), eq(panelsTable.isActive, true)));
  if (!panel) {
    res.status(400).json({ error: "Panel not found or inactive" });
    return;
  }

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, req.user!.id));
  if (!user) {
    res.status(400).json({ error: "User not found" });
    return;
  }

  const planPrice = parseFloat(plan.price);
  const userBalance = parseFloat(user.balance);

  if (userBalance < planPrice) {
    res.status(400).json({ error: `Insufficient balance. Need ₹${planPrice}, have ₹${userBalance.toFixed(2)}` });
    return;
  }

  const [availableKey] = await db.select().from(panelKeysTable).where(
    and(eq(panelKeysTable.panelId, plan.panelId), eq(panelKeysTable.isUsed, false), eq(panelKeysTable.durationDays, plan.durationDays))
  );

  if (!availableKey) {
    res.status(400).json({ error: "No keys available for this plan. Please contact support." });
    return;
  }

  await db.update(panelKeysTable).set({ isUsed: true, usedByUserId: user.id, usedAt: new Date() }).where(eq(panelKeysTable.id, availableKey.id));
  const newBalance = (userBalance - planPrice).toFixed(2);
  await db.update(usersTable).set({ balance: newBalance }).where(eq(usersTable.id, user.id));

  const [order] = await db.insert(ordersTable).values({
    userId: user.id,
    panelId: plan.panelId,
    panelName: panel.name,
    keyValue: availableKey.keyValue,
    durationDays: plan.durationDays,
    amount: planPrice.toFixed(2),
    status: "delivered",
  }).returning();

  await db.insert(transactionsTable).values({
    userId: user.id,
    type: "purchase",
    amount: `-${planPrice.toFixed(2)}`,
    description: `Purchased ${panel.name} - ${plan.durationDays} Days key`,
    status: "completed",
    referenceId: String(order.id),
  });

  res.status(201).json({
    id: order.id,
    userId: order.userId,
    panelId: order.panelId,
    panelName: order.panelName,
    keyValue: order.keyValue,
    durationDays: order.durationDays,
    amount: parseFloat(order.amount),
    status: order.status,
    createdAt: order.createdAt.toISOString(),
  });
});

router.get("/orders/stats", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const userId = req.user!.id;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const allOrders = await db.select().from(ordersTable).where(eq(ordersTable.userId, userId));
  const todayOrders = allOrders.filter(o => o.createdAt >= today).length;
  const totalOrders = allOrders.length;
  const deliveredOrders = allOrders.filter(o => o.status === "delivered").length;
  const pendingOrders = allOrders.filter(o => o.status === "pending").length;

  res.json({ todayOrders, totalOrders, pendingOrders, deliveredOrders });
});

export default router;
