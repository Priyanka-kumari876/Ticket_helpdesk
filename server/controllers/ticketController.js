import Ticket from "../models/Ticket.js";

export const createTicket = async (req, res) => {
  const ticket = await Ticket.create({
    ...req.body,
    reporter: req.user.id,
  });
  res.json(ticket);
};

export const getTickets = async (req, res) => {
  const tickets = await Ticket.find()
    .populate("assignee reporter", "name avatar")
    .sort({ createdAt: -1 });

  res.json(tickets);
};

export const getTicketById = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id).populate(
    "assignee reporter",
    "name avatar",
  );

  res.json(ticket);
};

export const updateTicket = async (req, res) => {
  const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(ticket);
};
