import express from "express";
import tokenRoutes from "./routes/tokenRoutes";
import notificationRoutes from "./routes/notificationRoutes";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:3000", // Next.js local dev
      "http://127.0.0.1:3000",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use("/api", tokenRoutes); // ex - POST /api/save-token
app.use("/api", notificationRoutes); // ex - POST /api/send-notification

export default app;
