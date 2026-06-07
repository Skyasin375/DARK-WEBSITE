import { Router } from "express";
import { eq, sql } from "drizzle-orm";
import { db, depositsTable, transactionsTable } from "@workspace/db";
import { requireAuth, AuthRequest } from "../middlewares/auth";

const router = Router();

router.get("/deposits", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const txns = await db.select().from(transactionsTable).where(eq(transactionsTable.userId, req.user!.id)).orderBy(sql`${transactionsTable.createdAt} DESC`);
  res.json(txns.map(t => ({
    id: t.id,
    userId: t.userId,
    type: t.type,
    amount: parseFloat(t.amount),
    description: t.description,
    status: t.status,
    referenceId: t.referenceId,
    createdAt: t.createdAt.toISOString(),
  })));
});

router.post("/deposits/create", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const { amount, referenceId, screenshotUrl } = req.body;

  if (!amount) {
    res.status(400).json({ error: "Amount is required" });
    return;
  }
  if (parseFloat(amount) < 10) {
    res.status(400).json({ error: "Minimum deposit amount is ₹10" });
    return;
  }
  if (!referenceId || !referenceId.toString().trim()) {
    res.status(400).json({ error: "Transaction / UTR ID is required" });
    return;
  }

  const [deposit] = await db.insert(depositsTable).values({
    userId: req.user!.id,
    amount: parseFloat(amount).toFixed(2),
    method: "upi",
    referenceId: referenceId.toString().trim(),
    screenshotUrl: screenshotUrl?.toString().trim() || null,
    status: "pending",
  }).returning();

  res.status(201).json({
    id: deposit.id,
    userId: deposit.userId,
    username: null,
    amount: parseFloat(deposit.amount),
    method: deposit.method,
    referenceId: deposit.referenceId,
    screenshotUrl: deposit.screenshotUrl,
    status: deposit.status,
    createdAt: deposit.createdAt.toISOString(),
  });
});

export default router;
