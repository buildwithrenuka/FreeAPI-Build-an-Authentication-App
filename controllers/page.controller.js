const { getCurrentUser } = require("../utils/api");

// ── GET / ────────────────────────────────────────────────────
function home(req, res) {
  res.redirect(req.session?.user ? "/dashboard" : "/login");
}

// ── GET /login ───────────────────────────────────────────────
function loginPage(req, res) {
  res.render("login", { title: "Login" });
}

// ── GET /register ────────────────────────────────────────────
function registerPage(req, res) {
  res.render("register", { title: "Register" });
}

// ── GET /dashboard ───────────────────────────────────────────
async function dashboard(req, res) {
  try {
    // Re-fetch fresh profile from FreeAPI using stored cookies
    const cookieHeader = req.session.freeApiCookies || "";
    const { ok, data } = await getCurrentUser(cookieHeader);

    if (ok) {
      req.session.user = data.data; // keep session in sync
    }
  } catch (err) {
    console.error("[dashboard] Could not refresh user:", err.message);
  }

  res.render("dashboard", { title: "Dashboard", user: req.session.user });
}

module.exports = { home, loginPage, registerPage, dashboard };
