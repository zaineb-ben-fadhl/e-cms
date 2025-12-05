import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
  {
    siteId: { type: String, default: "default" },
    title: { type: String, required: true },
    description: { type: String },
    location: { type: String },
    startDate: { type: Date, required: true },
    endDate: { type: Date }
  },
  { timestamps: true }
);

export default mongoose.model("Event", EventSchema);
