import express from "express";
import { createOrder } from "../controllers/paymentcontroller.js";
import { protect } from "../middlewares/auth.js";

const paymentRouter = express.Router();

paymentRouter.post("/create-order", protect, createOrder);

export default paymentRouter;