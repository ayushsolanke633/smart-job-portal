const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

dotenv.config();

const connectDB = require("./config/db");
connectDB();

const app = express();

// Create HTTP server for Socket.io
const server = http.createServer(app);

// Setup Socket.io
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// Store online users: userId → socketId
const onlineUsers = new Map();

io.on("connection", (socket) => {
  console.log(`Socket connected: ${socket.id}`);

  // User joins with their userId
  socket.on("join", (userId) => {
    onlineUsers.set(userId, socket.id);
    console.log(`User ${userId} is online`);
    // Broadcast online users list
    io.emit("onlineUsers", Array.from(onlineUsers.keys()));
  });

  // Handle sending message
  socket.on("sendMessage", (data) => {
    const { receiverId, message, sender } = data;
    const receiverSocketId = onlineUsers.get(receiverId);

    if (receiverSocketId) {
      // Send to receiver if online
      io.to(receiverSocketId).emit("receiveMessage", {
        sender,
        message,
        createdAt: new Date(),
      });
    }
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    onlineUsers.forEach((socketId, userId) => {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
        console.log(`User ${userId} went offline`);
      }
    });
    io.emit("onlineUsers", Array.from(onlineUsers.keys()));
  });
});

// Make io accessible in controllers
app.set("io", io);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/jobs", require("./routes/jobRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes"));
app.use("/api/profile", require("./routes/profileRoutes"));
app.use("/api/recommend", require("./routes/recommendRoutes"));
app.use("/api/chat", require("./routes/chatRoutes"));

app.get("/", (req, res) => res.send("Job Portal API is running..."));

app.use(function (err, req, res, next) {
  console.error("ERROR:", err.message);
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  return res.status(statusCode).json({
    success: false,
    message: err.message || "Server Error",
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));