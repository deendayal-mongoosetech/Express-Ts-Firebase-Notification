import express from "express";
import { sendNotificationController } from "../controllers/notification.controller";

const router = express.Router();

router.post("/send-notification", sendNotificationController);

export default router;
