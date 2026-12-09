const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  lastName: {
    type: String,
    required: true,
  },
  firstName: {
    type: String,
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: Number,
  },
  userRoles: {
    type: Array,
  },
});

module.exports = mongoose.model("User", userSchema, "user");
