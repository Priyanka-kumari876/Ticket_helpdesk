import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    status: {
      type: String,
      enum: ["To Do", "In Progress", "Done"],
      default: "To Do",
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    ticketType: { type: String, default: "Task" },
    project: String,
    dueDate: Date,
    reporter: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    assignee: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    tags: [String],
  },
  { timestamps: true },
);

export default mongoose.model("Ticket", ticketSchema);
