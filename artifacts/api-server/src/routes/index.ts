import { Router, type IRouter } from "express";
import healthRouter from "./health";
import domainsRouter from "./domains";

const router: IRouter = Router();

router.use(healthRouter);
router.use(domainsRouter);

export default router;
