import { Router, type IRouter } from "express";
import healthRouter from "./health";
import sectorsRouter from "./sectors";
import fieldTeamsRouter from "./fieldTeams";
import directivesRouter from "./directives";
import logEntriesRouter from "./logEntries";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use(sectorsRouter);
router.use(fieldTeamsRouter);
router.use(directivesRouter);
router.use(logEntriesRouter);
router.use(dashboardRouter);

export default router;
