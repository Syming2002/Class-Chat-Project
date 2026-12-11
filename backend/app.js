require("dotenv").config();

const express = require("express");
const connectDB = require("./config/database");

const app = express();
const port = 3000;
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const roomRoutes = require("./routes/roomRoutes");
const messageRoutes = require("./routes/messageRoutes");
app.use(express.static("public"));

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/rooms", roomRoutes);
app.use("/messages", messageRoutes);

// welcome page
app.get("/", (req, res) => {
  res.send("Welcome page !");
});

const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    // listen 3000 port
    console.log(`Example app listening on port ${port}`);
  });
};

startServer();
