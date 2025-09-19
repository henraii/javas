// router.js
const express = require("express");
const router = express.Router();
const userController = require("./controllers/userController.js");

// Home route
router.get("/", userController.home);

// Register route
router.post("/register", userController.register);

// Other routes (if any)
// router.get("/some-route", someController.someMethod);

module.exports = router;
