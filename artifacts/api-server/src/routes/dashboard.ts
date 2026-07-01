import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db } from "@workspace/db";
import {
  sectorsTable,
  fieldTeamsTable,
  directivesTable,
  odfDataTable,
  sanitationDataTable,
  incidentDataTable,
  mapNodesTable,
} from "@workspace/db";
import {
  GetDashboardSummaryResponse,
  GetOdfTrajectoryResponse,
  GetSanitationCoverageResponse,
  GetIncidentTrendsResponse,
  ListMapNodesResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/dashboard/summary", async (_req, res): Promise<void> => {
  const [sectors, teams, directives, odf, sanitation, incidents] = await Promise.all([
    db.select().from(sectorsTable),
    db.select().from(fieldTeamsTable),
    db.select().from(directivesTable),
    db.select().from(odfDataTable).orderBy(odfDataTable.periodOrder),
    db.select().from(sanitationDataTable).orderBy(sanitationDataTable.periodOrder),
    db.select().from(incidentDataTable).orderBy(incidentDataTable.periodOrder),
  ]);

  const totalActual = sectors.reduce((s, r) => s + r.actual, 0);
  const totalTarget = sectors.reduce((s, r) => s + r.target, 0);
  const efficiencyPct = totalTarget > 0 ? Math.round((totalActual / totalTarget) * 1000) / 10 : 0;

  const lastOdf = odf[odf.length - 1];
  const maxOdf = Math.max(...odf.map((d) => d.value), 1);
  const odfProgressPct = lastOdf ? Math.round((lastOdf.value / maxOdf) * 100) : 75;

  const lastSan = sanitation[sanitation.length - 1];
  const maxSan = Math.max(...sanitation.map((d) => d.value), 1);
  const sanitationProgressPct = lastSan ? Math.round((lastSan.value / maxSan) * 100) : 82;

  const lastIncident = incidents[incidents.length - 1];
  const resolutionRatePct =
    lastIncident && lastIncident.active + lastIncident.resolved > 0
      ? Math.round((lastIncident.resolved / (lastIncident.active + lastIncident.resolved)) * 1000) / 10
      : 88.5;

  const activeTeams = teams.filter((t) => t.status === "deployed").length;
  const activeDirectives = directives.filter((d) => d.status === "pending" || d.status === "active").length;

  res.json(
    GetDashboardSummaryResponse.parse({
      totalActual,
      totalTarget,
      efficiencyPct,
      resolutionRatePct,
      odfProgressPct,
      sanitationProgressPct,
      activeTeams,
      activeDirectives,
    })
  );
});

router.get("/dashboard/odf-trajectory", async (_req, res): Promise<void> => {
  const rows = await db.select().from(odfDataTable).orderBy(odfDataTable.periodOrder);
  res.json(GetOdfTrajectoryResponse.parse(rows.map((r) => ({ label: r.label, value: r.value }))));
});

router.get("/dashboard/sanitation-coverage", async (_req, res): Promise<void> => {
  const rows = await db.select().from(sanitationDataTable).orderBy(sanitationDataTable.periodOrder);
  res.json(GetSanitationCoverageResponse.parse(rows.map((r) => ({ label: r.label, value: r.value }))));
});

router.get("/dashboard/incident-trends", async (_req, res): Promise<void> => {
  const rows = await db.select().from(incidentDataTable).orderBy(incidentDataTable.periodOrder);
  res.json(GetIncidentTrendsResponse.parse(rows.map((r) => ({ time: r.time, active: r.active, resolved: r.resolved }))));
});

router.get("/dashboard/map-nodes", async (_req, res): Promise<void> => {
  const rows = await db.select().from(mapNodesTable);
  res.json(ListMapNodesResponse.parse(rows));
});

export default router;
