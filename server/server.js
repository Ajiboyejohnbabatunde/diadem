require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const path = require("path");
const mongoose = require("mongoose");
const { Server } = require("socket.io");

const authRoutes = require("./routes/authRoutes");
const kycRoutes = require("./routes/kycRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const adminRoutes = require("./routes/adminRoutes");
const escrowRoutes = require("./routes/escrowRoutes");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// Expose Socket.io instance to routes (used by Paystack Escrow Webhook)
app.set("io", io);

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/kyc", kycRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/escrow", escrowRoutes);

app.get("/", (req, res) => {
  res.json({ status: "Diadem Nigeria API & Socket Server Running" });
});

function containsBlockedContactInfo(rawText = "") {
  const text = String(rawText || "");
  const digitsOnly = text.replace(/\D/g, "");
  const compact = text.replace(/[\s\-()._]/g, "");

  const nigerianPhone = /(\+?234|0)[789][01]\d{8}/;
  const longDigits = /\d{7,}/;
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const urlRegex = /(https?:\/\/|www\.|\.com|\.ng|\.org|\.net|\.io|\.me)/i;
  const handleRegex = /(^|\s)@[a-zA-Z0-9._]{2,}/;
  const socialWords =
    /\b(whatsapp|whats\s*app|watsapp|wa\.me|telegram|t\.me|instagram|insta|ig|facebook|fb|twitter|x\.com|tiktok|tik\s*tok|snapchat|snap|linkedin|youtube|youtu\.be|threads|wechat|messenger|signal|viber|imo)\b/i;
  const bankWords =
    /\b(account\s*no|account\s*number|acct\s*no|acct|opay|palmpay|moniepoint|kuda|gtbank|gtb|zenith|access\s*bank|uba|first\s*bank|fcmb|fidelity|sterling|union\s*bank|wema|alat|polaris|stanbic|ecobank|call\s*me|text\s*me|dm\s*me|my\s*number|phone\s*number)\b/i;

  return (
    nigerianPhone.test(compact) ||
    longDigits.test(digitsOnly) ||
    emailRegex.test(text) ||
    urlRegex.test(text) ||
    handleRegex.test(text) ||
    socialWords.test(text) ||
    bankWords.test(text)
  );
}

const onlineUsers = new Map();

io.on("connection", (socket) => {
  socket.on("user_online", ({ userId, fullName }) => {
    if (userId) {
      onlineUsers.set(userId, { socketId: socket.id, fullName });
      io.emit("online_users_update", Array.from(onlineUsers.keys()));
    }
  });

  socket.on("join_room", (roomId) => {
    socket.join(roomId);
  });

  socket.on("send_message", (data) => {
    if (containsBlockedContactInfo(data.text)) {
      socket.emit("message_blocked", {
        reason:
          "Security Alert: Phone numbers, bank details, social media names, and @usernames are blocked on Diadem. Use Diadem Voice/Video Call and Diadem Escrow.",
      });
      return;
    }
    io.to(data.roomId).emit("receive_message", {
      ...data,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    });
  });

  socket.on("call_user", (data) => {
    socket.to(data.roomId).emit("incoming_call", data);
  });

  socket.on("receiver_ready", (roomId) => {
    socket.to(roomId).emit("receiver_ready");
  });

  socket.on("signal_call", (data) => {
    socket.to(data.roomId).emit("call_signal", data);
  });

  socket.on("end_call", (roomId) => {
    io.to(roomId).emit("call_ended");
  });

  socket.on("disconnect", () => {
    for (const [uid, info] of onlineUsers.entries()) {
      if (info.socketId === socket.id) {
        onlineUsers.delete(uid);
        break;
      }
    }
    io.emit("online_users_update", Array.from(onlineUsers.keys()));
  });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    server.listen(PORT, () => console.log(`Diadem Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection error:", err.message));
