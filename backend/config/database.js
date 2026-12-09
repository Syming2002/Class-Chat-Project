const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connexion success");
  } catch (error) {
    console.error("Error MongoDB: ", error.message);
    process.exit();
  }
};

module.exports = connectDB;
