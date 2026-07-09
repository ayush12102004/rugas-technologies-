const express = require("express");
const { register, login, updateProfile } = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.patch("/profile", authMiddleware, updateProfile);

module.exports = router;
