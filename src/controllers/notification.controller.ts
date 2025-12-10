import { Request, Response } from "express";
import { sendNotification } from "../services/notification.service";

export const sendNotificationController = async (
  req: Request,
  res: Response
) => {
  try {
    const { token, title, body, image, clickAction, storyId } = req.body;

    if (!token || !title || !body) {
      return res.status(400).json({
        success: false,
        message: "token, title and body are required!",
      });
    }

    const response = await sendNotification({
      token,
      title,
      body,
      image,
      clickAction,
      storyId,
    });

    return res.status(200).json({
      success: true,
      response,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
