const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const complaintRoutes = require("./routes/complaintRoutes");

console.log("🔥 authRoutes loaded");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.log("❌ MongoDB Error:", err);
  });

// Test Routes
app.get("/", (req, res) => {
  res.send("🚆 SCR Backend Running");
});

app.get("/test", (req, res) => {
  res.send("SERVER OK");
});

// ==========================
// SOCKET.IO TRAIN TRACKING
// ==========================
io.on("connection", (socket) => {
  console.log("🟢 User Connected");

  const stations = [
    "Vijayawada",
    "Tenali",
    "Bapatla",
    "Ongole",
    "Nellore",
    "Gudur",
    "Chennai",
  ];

  let index = 0;

  const interval = setInterval(() => {
    socket.emit("trainUpdate", {
      trainNo: "12727",
      trainName: "Godavari Express",
      currentStation: stations[index],
      nextStation:
        stations[index + 1] || "Destination",
      speed:
        Math.floor(Math.random() * 30) + 70,
      delay:
        Math.floor(Math.random() * 10),
      platform:
        Math.floor(Math.random() * 5) + 1,
      updatedAt: new Date().toLocaleTimeString(),
    });

    index++;

    if (index >= stations.length) {
      index = 0;
    }
  }, 5000);

  socket.on("disconnect", () => {
    clearInterval(interval);
    console.log("🔴 User Disconnected");
  });
});

// Server Start
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});