// server/index.js

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

// Create the express app
const app = express();
app.use(cors()); // Use cors middleware

// Create an HTTP server from the express app
const server = http.createServer(app);

// Create a new Socket.IO server and attach it to the HTTP server
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000", // The origin of our React app
    methods: ["GET", "POST"],
  },
});

// Listen for a connection event from a client
io.on("connection", (socket) => {
  console.log(`User Connected: ${socket.id}`);

  // Listen for a "join_room" event from the client
  socket.on("join_room", (data) => {
    socket.join(data);
    console.log(`User with ID: ${socket.id} joined room: ${data}`);
  });

  // Listen for a "send_message" event
  socket.on("send_message", (data) => {
    socket.to(data.room).emit("receive_message", data);
  });

  // Listen for the disconnect event
  socket.on("disconnect", () => {
    console.log("User Disconnected", socket.id);
  });
});

// Define the port and start the server
const PORT = 3001;
server.listen(PORT, () => {
  console.log(`SERVER IS RUNNING ON PORT ${PORT}`);
});