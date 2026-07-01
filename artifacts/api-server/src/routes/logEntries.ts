import { Router, type IRouter } from "express";
import { desc } from "drizzle-orm";
import { db } from "@workspace/db";
import { logEntriesTable } from "@workspace/db";
import { ListLogEntriesResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/log-entries", async (_req, res): Promise<void> => {
  const rows = await db
    .select()
    .from(logEntriesTable)
    .orderBy(desc(logEntriesTable.createdAt))
    .limit(20);
  res.json(ListLogEntriesResponse.parse(rows));
});

export default router;
