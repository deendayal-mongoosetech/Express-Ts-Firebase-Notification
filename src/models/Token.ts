import mongoose from "mongoose";

const tokenSchema = new mongoose.Schema(
  {
    token: { type: String, required: true, unique: true },
    // userId: { type: String, default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Token", tokenSchema);
