import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import panelsRouter from "./panels";
import ordersRouter from "./orders";
import depositsRouter from "./deposits";
import leaderboardRouter from "./leaderboard";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(panelsRouter);
router.use(ordersRouter);
router.use(depositsRouter);
router.use(leaderboardRouter);
router.use(adminRouter);

export default router;
