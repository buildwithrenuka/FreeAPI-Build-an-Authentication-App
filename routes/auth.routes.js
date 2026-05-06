const express = require("express");
const router = express.Router();
const { register, login, logout } = require("../controllers/auth.controller");
const { requireAuth } = require("../middlewares/auth.middleware");

router.post("/register", register);
router.post("/login", login);
router.post("/logout", requireAuth, logout);

module.exports = router;
