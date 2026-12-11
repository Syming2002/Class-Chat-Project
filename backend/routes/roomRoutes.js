const express = require("express");

const router = express.Router();

const roomsController = require("../controller/rooms.controller");

// const checkKey = require("../middlewares/checkKey");

router.get("/", roomsController.getAll);
router.get("/id/:id", roomsController.getById);
router.get("/search/:nom", roomsController.searchByName);
router.post("/add", roomsController.create);
router.put("/modify/:id", roomsController.update);
router.delete("/delete/:id", roomsController.delete);

module.exports = router;
