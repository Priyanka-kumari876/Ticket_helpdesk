import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Ticket from "./models/Ticket.js";
import Comment from "./models/Comment.js";

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo connected");

    await User.deleteMany();
    await Ticket.deleteMany();
    await Comment.deleteMany();

    const users = await User.insertMany([
      {
        name: "Priyanka Kumari",
        email: "priyanka@test.com",
        password: await bcrypt.hash("123456", 10),
      },
      {
        name: "Piyush Dev",
        email: "piyush@test.com",
        password: await bcrypt.hash("123456", 10),
      },
      {
        name: "Prince",
        email: "prince@test.com",
        password: await bcrypt.hash("123456", 10),
      },
    ]);

    const tickets = await Ticket.insertMany([
      {
        title: "Unable to access dashboard",
        description:
          "Dashboard is not loading after login. Getting blank screen.",
        status: "To Do",
        priority: "High",
        assignee: users[0]._id,
      },
      {
        title: "Email notifications not received",
        description: "Not receiving ticket update emails since last week.",
        status: "In Progress",
        priority: "Medium",
        assignee: users[1]._id,
      },
      {
        title: "Performance issue on reports page",
        description: "Reports page takes more than 30 seconds to load.",
        status: "To Do",
        priority: "Low",
        assignee: users[2]._id,
      },
    ]);

    await Comment.insertMany([
      {
        ticket: tickets[0]._id,
        author: users[1]._id,
        content: "We are checking this issue. Will update soon.",
        isPrivate: false,
      },
      {
        ticket: tickets[0]._id,
        author: users[0]._id,
        content: "Might be related to recent frontend deploy.",
        isPrivate: true,
      },
      {
        ticket: tickets[1]._id,
        author: users[2]._id,
        content: "Checking logs.",
        isPrivate: false,
      },
    ]);

    console.log("dummy data seeded");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
