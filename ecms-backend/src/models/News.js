import mongoose from "mongoose";

const NewsSchema = new mongoose.Schema(
  {
    siteId: { type: String, default: "default" },
    title: { type: String, required: true },
    excerpt: { type: String },
    content: { type: String, required: true },
    publishedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("News", NewsSchema);
