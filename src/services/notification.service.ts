import { Message } from "firebase-admin/messaging";
import admin from "../config/firebase";

export interface PushNotificationPayload {
  token: string;
  title: string;
  body: string;
  image?: string;
  clickAction?: string;
  storyId?: string;
  topic?: string; // future use
  icon?: string;
  badge?: string;
  sound?: string;
}

export const sendNotification = async (payload: PushNotificationPayload) => {
  const {
    token,
    title,
    body,
    image,
    clickAction,
    storyId,
    icon,
    badge = "1",
    sound = "default",
  } = payload;

  const message = {
    token,
    notification: {
      title,
      body,
      image,
    },
    webpush: {
      fcmOptions: {
        link: clickAction || "/", // Default redirect to homepage
      },
      notification: {
        icon: icon || "/android-chrome-192x192.png",
        badge,
      },
    },
    android: {
      notification: {
        clickAction,
        imageUrl: image,
        sound,
        priority: "high" as any,
      },
    },
    data: {
      storyId: storyId || "",
      clickAction: clickAction || "",
      image: image || "",
    },
  };

  return admin.messaging().send(message);
};
