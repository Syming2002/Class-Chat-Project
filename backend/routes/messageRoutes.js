const express = require("express");

const router = express.Router();

const messagesController = require("../controller/messages.controller");

// const checkKey = require("../middlewares/checkKey");

router.get("/", messagesController.getAll);
router.get("/id/:id", messagesController.getById);
router.get("/search/:nom", messagesController.searchByName);
router.post("/add", messagesController.create);
router.put("/modify/:id", messagesController.update);
router.delete("/delete/:id", messagesController.delete);

module.exports = router;
