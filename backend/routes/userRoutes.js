const express = require("express");

const router = express.Router();

const usersController = require("../controller/users.controller");

// const checkKey = require("../middlewares/checkKey");

router.get("/", usersController.getAll);
// router.get("/id/:id", usersController.getById);
// router.get("/search/:nom", usersController.searchByName);
// router.post("/add", usersController.create);
// router.put("/modify/:id", usersController.update);
// router.delete("/delete/:id", usersController.delete);

module.exports = router;
