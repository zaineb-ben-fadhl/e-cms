import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    budget: Number,
    status: { type: String, default: "En cours" }, // par ex.
    progress: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Project", ProjectSchema);
