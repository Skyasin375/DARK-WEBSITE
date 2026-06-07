import { Router } from "express";
import { sql, eq } from "drizzle-orm";
import { db, ordersTable, usersTable } from "@workspace/db";
import { requireAuth, AuthRequest } from "../middlewares/auth";

const router = Router();

router.get("/leaderboard", async (_req, res): Promise<void> => {
  const result = await db
    .select({
      userId: ordersTable.userId,
      totalOrders: sql<number>`count(${ordersTable.id})`.as("total_orders"),
    })
    .from(ordersTable)
    .groupBy(ordersTable.userId)
    .orderBy(sql`count(${ordersTable.id}) DESC`)
    .limit(10);

  const leaderboard = await Promise.all(
    result.map(async (row, index) => {
      const [user] = await db.select().from(usersTable).where(eq(usersTable.id, row.userId));
      return {
        rank: index + 1,
        username: user ? `@${user.username}` : `@user${row.userId}`,
        role: user?.role || "user",
        totalOrders: Number(row.totalOrders),
      };
    })
  );

  res.json(leaderboard);
});

router.get("/dashboard/summary", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const userId = req.user!.id;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
  const allOrders = await db.select().from(ordersTable).where(eq(ordersTable.userId, userId));
  const todayOrders = allOrders.filter(o => o.createdAt >= today);

  const todayEarnings = 0;

  res.json({
    balance: user ? parseFloat(user.balance) : 0,
    todayOrders: todayOrders.length,
    totalOrders: allOrders.length,
    todayEarnings,
  });
});

export default router;
