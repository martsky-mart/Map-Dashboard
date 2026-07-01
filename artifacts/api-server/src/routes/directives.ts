import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db } from "@workspace/db";
import { directivesTable } from "@workspace/db";
import {
  ListDirectivesResponse,
  CreateDirectiveBody,
  CreateDirectiveResponse,
  UpdateDirectiveBody,
  UpdateDirectiveParams,
  UpdateDirectiveResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function timeAgo(date: Date): string {
  const diffMs = Date.now() - date.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function formatRow(row: typeof directivesTable.$inferSelect) {
  return {
    ...row,
    timeAgo: timeAgo(row.createdAt),
    createdAt: row.createdAt.toISOString(),
  };
}

router.get("/directives", async (_req, res): Promise<void> => {
  const rows = await db
    .select()
    .from(directivesTable)
    .orderBy(desc(directivesTable.createdAt));
  res.json(ListDirectivesResponse.parse(rows.map(formatRow)));
});

router.post("/directives", async (req, res): Promise<void> => {
  const parsed = CreateDirectiveBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db
    .insert(directivesTable)
    .values(parsed.data)
    .returning();
  res.status(201).json(CreateDirectiveResponse.parse(formatRow(row)));
});

router.patch("/directives/:id", async (req, res): Promise<void> => {
  const rawId = Array.isArray(req.params.id)
    ? req.params.id[0]
    : req.params.id;
  const params = UpdateDirectiveParams.safeParse({ id: parseInt(rawId, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateDirectiveBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db
    .update(directivesTable)
    .set(parsed.data)
    .where(eq(directivesTable.id, params.data.id))
    .returning();
  if (!row) {
    res.status(404).json({ error: "Directive not found" });
    return;
  }
  res.json(UpdateDirectiveResponse.parse(formatRow(row)));
});

export default router;
