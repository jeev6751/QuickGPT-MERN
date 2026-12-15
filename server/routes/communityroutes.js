import express from "express";
import { getCommunityImages } from "../controllers/communitycontroller.js";

const communityRouter = express.Router();

communityRouter.get("/images", getCommunityImages);

export default communityRouter;