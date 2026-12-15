import express from "express";

import {
    createChat,
    deleteChat,
    getChats,
    generateResponse
} from "../controllers/chatcontroller.js";

import { protect } from "../middlewares/auth.js";


const chatRouter = express.Router();


chatRouter.get("/create", protect, createChat);

chatRouter.get("/get", protect, getChats);

chatRouter.post("/delete", protect, deleteChat);

chatRouter.post("/generate", protect, generateResponse);

export default chatRouter;