const express = require("express");
const router = express.Router();
const { home, loginPage, registerPage, dashboard } = require("../controllers/page.controller");
const { requireAuth, redirectIfAuth } = require("../middlewares/auth.middleware");

router.get("/", home);
router.get("/login", redirectIfAuth, loginPage);
router.get("/register", redirectIfAuth, registerPage);
router.get("/dashboard", requireAuth, dashboard);

module.exports = router;
