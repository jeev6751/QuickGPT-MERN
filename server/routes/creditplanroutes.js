import express from "express";
import { getCreditPlans } from "../controllers/creditplancontroller.js";

const creditPlanRouter = express.Router();

creditPlanRouter.get("/plans", getCreditPlans);

export default creditPlanRouter;