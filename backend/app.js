require("dotenv").config();

const express = require("express");
const connectDB = require("./config/database");

const app = express();
const port = 3000;
app.use(express.json());

const userRoutes = require("./routes/userRoutes");
app.use(express.static("public"));

app.use("/users", userRoutes);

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
