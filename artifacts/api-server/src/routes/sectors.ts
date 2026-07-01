import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { sectorsTable } from "@workspace/db";
import { ListSectorsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/sectors", async (_req, res): Promise<void> => {
  const rows = await db.select().from(sectorsTable).orderBy(sectorsTable.id);
  res.json(ListSectorsResponse.parse(rows));
});

export default router;
