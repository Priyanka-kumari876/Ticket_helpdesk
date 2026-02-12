import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    ticket: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket" },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    content: String,
    isPrivate: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model("Comment", commentSchema);
