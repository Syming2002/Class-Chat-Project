const express = require("express");

const router = express.Router();

const roomsController = require("../controller/rooms.controller");

// const checkKey = require("../middlewares/checkKey");

router.get("/", roomsController.getAll);
// router.get("/id/:id", usersController.getById);
// router.get("/search/:nom", usersController.searchByName);
// router.post("/add", usersController.create);
// router.put("/modify/:id", usersController.update);
// router.delete("/delete/:id", usersController.delete);

module.exports = router;
