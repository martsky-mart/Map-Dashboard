import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db } from "@workspace/db";
import { fieldTeamsTable } from "@workspace/db";
import {
  ListFieldTeamsResponse,
  CreateFieldTeamBody,
  CreateFieldTeamResponse,
  UpdateFieldTeamBody,
  UpdateFieldTeamParams,
  UpdateFieldTeamResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/field-teams", async (_req, res): Promise<void> => {
  const rows = await db.select().from(fieldTeamsTable).orderBy(fieldTeamsTable.id);
  res.json(ListFieldTeamsResponse.parse(rows));
});

router.post("/field-teams", async (req, res): Promise<void> => {
  const parsed = CreateFieldTeamBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.insert(fieldTeamsTable).values(parsed.data).returning();
  res.status(201).json(CreateFieldTeamResponse.parse(row));
});

router.patch("/field-teams/:id", async (req, res): Promise<void> => {
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateFieldTeamParams.safeParse({ id: parseInt(rawId, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateFieldTeamBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db
    .update(fieldTeamsTable)
    .set(parsed.data)
    .where(eq(fieldTeamsTable.id, params.data.id))
    .returning();
  if (!row) {
    res.status(404).json({ error: "Field team not found" });
    return;
  }
  res.json(UpdateFieldTeamResponse.parse(row));
});

export default router;
