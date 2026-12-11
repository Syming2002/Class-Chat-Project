const mongoose = require("mongoose");

// créer le schéma
const messageSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    applyTimestamps: true,
  },
);

module.exports = mongoose.model("Message", messageSchema, "message");
