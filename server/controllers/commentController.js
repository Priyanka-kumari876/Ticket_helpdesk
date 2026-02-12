import Comment from "../models/Comment.js";

export const createComment = async (req, res) => {
  try {
    const { ticketId, content, isPrivate } = req.body;

    const comment = await Comment.create({
      ticket: ticketId,
      author: req.user.id,
      content,
      isPrivate,
    });

    const populatedComment = await comment.populate("author", "name avatar");

    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCommentsByTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;

    const comments = await Comment.find({
      ticket: ticketId,
    })
      .populate("author", "name avatar")
      .sort({ createdAt: 1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
