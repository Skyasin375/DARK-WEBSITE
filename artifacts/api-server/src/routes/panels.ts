import { Router } from "express";
import { eq, and } from "drizzle-orm";
import { db, panelsTable, panelPlansTable } from "@workspace/db";

const router = Router();

async function getPanelWithPlans(panelId: number) {
  const [panel] = await db.select().from(panelsTable).where(eq(panelsTable.id, panelId));
  if (!panel) return null;
  const plans = await db.select().from(panelPlansTable).where(eq(panelPlansTable.panelId, panelId));
  return {
    ...panel,
    features: panel.features || [],
    tags: panel.tags || [],
    plans: plans.map(p => ({
      id: p.id,
      panelId: p.panelId,
      durationDays: p.durationDays,
      price: parseFloat(p.price),
    })),
    createdAt: panel.createdAt.toISOString(),
  };
}

router.get("/panels", async (_req, res): Promise<void> => {
  const panels = await db.select().from(panelsTable).where(eq(panelsTable.isActive, true));
  const result = await Promise.all(panels.map(p => getPanelWithPlans(p.id)));
  res.json(result.filter(Boolean));
});

router.get("/panels/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid panel ID" });
    return;
  }

  const panel = await getPanelWithPlans(id);
  if (!panel) {
    res.status(404).json({ error: "Panel not found" });
    return;
  }
  res.json(panel);
});

export { getPanelWithPlans };
export default router;
