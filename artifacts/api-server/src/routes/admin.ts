import { Router } from "express";
import { eq, sql, and } from "drizzle-orm";
import { db, panelsTable, panelPlansTable, panelKeysTable, depositsTable, transactionsTable, usersTable, ordersTable } from "@workspace/db";
import { requireAdmin, AuthRequest } from "../middlewares/auth";

const router = Router();

// --- ADMIN PANELS ---
router.get("/admin/panels", requireAdmin, async (_req, res): Promise<void> => {
  const panels = await db.select().from(panelsTable).orderBy(sql`${panelsTable.createdAt} DESC`);
  const result = await Promise.all(panels.map(async panel => {
    const plans = await db.select().from(panelPlansTable).where(eq(panelPlansTable.panelId, panel.id));
    return {
      ...panel,
      features: panel.features || [],
      tags: panel.tags || [],
      plans: plans.map(p => ({ id: p.id, panelId: p.panelId, durationDays: p.durationDays, price: parseFloat(p.price) })),
      createdAt: panel.createdAt.toISOString(),
    };
  }));
  res.json(result);
});

router.post("/admin/panels", requireAdmin, async (req, res): Promise<void> => {
  const { name, description, features, tags, notice, imageUrl, isActive } = req.body;
  if (!name) { res.status(400).json({ error: "Name is required" }); return; }

  const [panel] = await db.insert(panelsTable).values({
    name,
    description: description || "",
    features: features || [],
    tags: tags || [],
    notice: notice || null,
    imageUrl: imageUrl || null,
    isActive: isActive !== false,
  }).returning();

  res.status(201).json({ ...panel, features: panel.features || [], tags: panel.tags || [], plans: [], createdAt: panel.createdAt.toISOString() });
});

router.patch("/admin/panels/:id", requireAdmin, async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  const { name, description, features, tags, notice, imageUrl, isActive } = req.body;

  const updates: Record<string, unknown> = {};
  if (name != null) updates.name = name;
  if (description != null) updates.description = description;
  if (features != null) updates.features = features;
  if (tags != null) updates.tags = tags;
  if (notice !== undefined) updates.notice = notice;
  if (imageUrl !== undefined) updates.imageUrl = imageUrl;
  if (isActive != null) updates.isActive = isActive;

  const [panel] = await db.update(panelsTable).set(updates).where(eq(panelsTable.id, id)).returning();
  if (!panel) { res.status(404).json({ error: "Panel not found" }); return; }

  const plans = await db.select().from(panelPlansTable).where(eq(panelPlansTable.panelId, id));
  res.json({ ...panel, features: panel.features || [], tags: panel.tags || [], plans: plans.map(p => ({ id: p.id, panelId: p.panelId, durationDays: p.durationDays, price: parseFloat(p.price) })), createdAt: panel.createdAt.toISOString() });
});

router.delete("/admin/panels/:id", requireAdmin, async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  await db.delete(panelsTable).where(eq(panelsTable.id, id));
  res.sendStatus(204);
});

// --- ADMIN PLANS ---
router.post("/admin/panels/:id/plans", requireAdmin, async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const panelId = parseInt(raw, 10);
  const { durationDays, price } = req.body;
  if (!durationDays || !price) { res.status(400).json({ error: "durationDays and price required" }); return; }

  const [plan] = await db.insert(panelPlansTable).values({
    panelId,
    durationDays: parseInt(durationDays),
    price: parseFloat(price).toFixed(2),
  }).returning();

  res.status(201).json({ id: plan.id, panelId: plan.panelId, durationDays: plan.durationDays, price: parseFloat(plan.price) });
});

router.delete("/admin/plans/:id", requireAdmin, async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  await db.delete(panelPlansTable).where(eq(panelPlansTable.id, id));
  res.sendStatus(204);
});

// --- ADMIN KEYS ---
router.post("/admin/panels/:id/keys", requireAdmin, async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const panelId = parseInt(raw, 10);
  const { keys, durationDays } = req.body;
  if (!keys || !Array.isArray(keys) || keys.length === 0) { res.status(400).json({ error: "keys array required" }); return; }
  if (!durationDays) { res.status(400).json({ error: "durationDays required" }); return; }

  const rows = keys.map((k: string) => ({ panelId, keyValue: k.trim(), durationDays: parseInt(durationDays), isUsed: false }));
  await db.insert(panelKeysTable).values(rows);

  res.status(201).json({ message: `${keys.length} keys added successfully` });
});

router.get("/admin/panels/:id/keys", requireAdmin, async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const panelId = parseInt(raw, 10);
  const keys = await db.select().from(panelKeysTable).where(eq(panelKeysTable.panelId, panelId)).orderBy(sql`${panelKeysTable.createdAt} DESC`);
  res.json(keys.map(k => ({
    id: k.id,
    panelId: k.panelId,
    keyValue: k.keyValue,
    durationDays: k.durationDays,
    isUsed: k.isUsed,
    usedByUserId: k.usedByUserId,
    createdAt: k.createdAt.toISOString(),
  })));
});

// --- ADMIN DEPOSITS ---
router.get("/admin/deposits", requireAdmin, async (_req, res): Promise<void> => {
  const deposits = await db.select().from(depositsTable).orderBy(sql`${depositsTable.createdAt} DESC`);
  const result = await Promise.all(deposits.map(async d => {
    const [user] = await db.select({ username: usersTable.username }).from(usersTable).where(eq(usersTable.id, d.userId));
    return {
      id: d.id,
      userId: d.userId,
      username: user?.username || null,
      amount: parseFloat(d.amount),
      method: d.method,
      referenceId: d.referenceId,
      screenshotUrl: d.screenshotUrl || null,
      status: d.status,
      createdAt: d.createdAt.toISOString(),
    };
  }));
  res.json(result);
});

router.post("/admin/deposits/:id/approve", requireAdmin, async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  const [deposit] = await db.select().from(depositsTable).where(eq(depositsTable.id, id));
  if (!deposit) { res.status(404).json({ error: "Deposit not found" }); return; }
  if (deposit.status !== "pending") { res.status(400).json({ error: "Deposit is not pending" }); return; }

  await db.update(depositsTable).set({ status: "approved" }).where(eq(depositsTable.id, id));

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, deposit.userId));
  if (user) {
    const newBalance = (parseFloat(user.balance) + parseFloat(deposit.amount)).toFixed(2);
    await db.update(usersTable).set({ balance: newBalance }).where(eq(usersTable.id, user.id));
    await db.insert(transactionsTable).values({
      userId: user.id,
      type: "deposit",
      amount: deposit.amount,
      description: `Deposit via ${deposit.method.toUpperCase()} approved`,
      status: "completed",
      referenceId: deposit.referenceId,
    });
  }

  res.json({ message: "Deposit approved and balance credited" });
});

router.post("/admin/deposits/:id/reject", requireAdmin, async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  const [deposit] = await db.select().from(depositsTable).where(eq(depositsTable.id, id));
  if (!deposit) { res.status(404).json({ error: "Deposit not found" }); return; }
  if (deposit.status !== "pending") { res.status(400).json({ error: "Deposit is not pending" }); return; }

  await db.update(depositsTable).set({ status: "rejected" }).where(eq(depositsTable.id, id));
  res.json({ message: "Deposit rejected" });
});

// --- ADMIN USERS ---
router.get("/admin/users", requireAdmin, async (_req, res): Promise<void> => {
  const users = await db.select().from(usersTable).orderBy(sql`${usersTable.createdAt} DESC`);
  const result = await Promise.all(users.map(async u => {
    const orders = await db.select().from(ordersTable).where(eq(ordersTable.userId, u.id));
    return {
      id: u.id,
      username: u.username,
      email: u.email,
      role: u.role,
      balance: parseFloat(u.balance),
      isBanned: u.isBanned,
      totalOrders: orders.length,
      createdAt: u.createdAt.toISOString(),
    };
  }));
  res.json(result);
});

router.patch("/admin/users/:id", requireAdmin, async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  const { role, isBanned } = req.body;

  const updates: Record<string, unknown> = {};
  if (role != null) updates.role = role;
  if (isBanned != null) updates.isBanned = isBanned;

  const [user] = await db.update(usersTable).set(updates).where(eq(usersTable.id, id)).returning();
  if (!user) { res.status(404).json({ error: "User not found" }); return; }

  const orders = await db.select().from(ordersTable).where(eq(ordersTable.userId, id));
  res.json({
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    balance: parseFloat(user.balance),
    isBanned: user.isBanned,
    totalOrders: orders.length,
    createdAt: user.createdAt.toISOString(),
  });
});

router.post("/admin/users/:id/balance", requireAdmin, async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  const { amount, reason } = req.body;
  if (amount == null || !reason) { res.status(400).json({ error: "amount and reason required" }); return; }

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id));
  if (!user) { res.status(404).json({ error: "User not found" }); return; }

  const newBalance = (parseFloat(user.balance) + parseFloat(amount)).toFixed(2);
  await db.update(usersTable).set({ balance: newBalance }).where(eq(usersTable.id, id));
  await db.insert(transactionsTable).values({
    userId: id,
    type: amount >= 0 ? "deposit" : "deduction",
    amount: parseFloat(amount).toFixed(2),
    description: `Admin adjustment: ${reason}`,
    status: "completed",
    referenceId: null,
  });

  res.json({ message: `Balance adjusted. New balance: ₹${newBalance}` });
});

// --- ADMIN ORDERS ---
router.get("/admin/orders", requireAdmin, async (_req, res): Promise<void> => {
  const orders = await db.select().from(ordersTable).orderBy(sql`${ordersTable.createdAt} DESC`);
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

// --- ADMIN MANUAL KEY ASSIGN ---
router.post("/admin/orders/manual", requireAdmin, async (req, res): Promise<void> => {
  const { userId, panelId, keyValue, durationDays } = req.body;
  if (!userId || !panelId || !keyValue) {
    res.status(400).json({ error: "userId, panelId, and keyValue are required" });
    return;
  }
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
  if (!user) { res.status(404).json({ error: "User not found" }); return; }

  const [panel] = await db.select().from(panelsTable).where(eq(panelsTable.id, panelId));
  if (!panel) { res.status(404).json({ error: "Panel not found" }); return; }

  const [order] = await db.insert(ordersTable).values({
    userId,
    panelId,
    panelName: panel.name,
    keyValue: keyValue.trim(),
    durationDays: durationDays || 30,
    amount: "0.00",
    status: "completed",
  }).returning();

  await db.update(panelKeysTable)
    .set({ isUsed: true })
    .where(and(eq(panelKeysTable.panelId, panelId), eq(panelKeysTable.keyValue, keyValue.trim())));

  res.json({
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

// --- ADMIN DASHBOARD ---
router.get("/admin/dashboard", requireAdmin, async (_req, res): Promise<void> => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [totalUsers] = await db.select({ count: sql<number>`count(*)` }).from(usersTable);
  const [totalOrders] = await db.select({ count: sql<number>`count(*)` }).from(ordersTable);
  const [totalRevenue] = await db.select({ sum: sql<number>`COALESCE(sum(${ordersTable.amount}::numeric), 0)` }).from(ordersTable);
  const [pendingDeposits] = await db.select({ count: sql<number>`count(*)` }).from(depositsTable).where(eq(depositsTable.status, "pending"));
  const todayOrdersResult = await db.select().from(ordersTable).where(sql`${ordersTable.createdAt} >= ${today}`);
  const todayRevenue = todayOrdersResult.reduce((sum, o) => sum + parseFloat(o.amount), 0);
  const [totalPanels] = await db.select({ count: sql<number>`count(*)` }).from(panelsTable);
  const [totalKeys] = await db.select({ count: sql<number>`count(*)` }).from(panelKeysTable);
  const [usedKeys] = await db.select({ count: sql<number>`count(*)` }).from(panelKeysTable).where(eq(panelKeysTable.isUsed, true));

  res.json({
    totalUsers: Number(totalUsers.count),
    totalOrders: Number(totalOrders.count),
    totalRevenue: Number(totalRevenue.sum),
    pendingDeposits: Number(pendingDeposits.count),
    todayOrders: todayOrdersResult.length,
    todayRevenue,
    totalPanels: Number(totalPanels.count),
    totalKeys: Number(totalKeys.count),
    usedKeys: Number(usedKeys.count),
  });
});

export default router;
