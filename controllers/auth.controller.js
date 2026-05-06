const { registerUser, loginUser, logoutUser } = require("../utils/api");

// ── POST /auth/register ──────────────────────────────────────
async function register(req, res) {
  const { username, email, password, role } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Username, email and password are required.",
    });
  }

  try {
    const { ok, data } = await registerUser({
      username,
      email,
      password,
      role: role || "USER",
    });

    if (!ok) {
      return res.status(400).json({
        success: false,
        message: data.message || "Registration failed.",
      });
    }

    return res.json({ success: true, message: "Account created! You can now log in." });
  } catch (err) {
    console.error("[register]", err);
    return res.status(500).json({ success: false, message: "Server error. Try again." });
  }
}

// ── POST /auth/login ─────────────────────────────────────────
async function login(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Username and password are required.",
    });
  }

  try {
    const { ok, data, cookies } = await loginUser({ username, password });

    if (!ok) {
      return res.status(401).json({
        success: false,
        message: data.message || "Invalid credentials.",
      });
    }

    // Store user + FreeAPI cookies in server-side session
    req.session.user = data.data?.user || {};
    req.session.freeApiCookies = cookies.join("; ");

    return res.json({ success: true, message: "Logged in successfully." });
  } catch (err) {
    console.error("[login]", err);
    return res.status(500).json({ success: false, message: "Server error. Try again." });
  }
}

// ── POST /auth/logout ────────────────────────────────────────
async function logout(req, res) {
  try {
    const cookieHeader = req.session.freeApiCookies || "";
    await logoutUser(cookieHeader);
  } catch (err) {
    console.error("[logout] FreeAPI error (continuing anyway):", err.message);
  }

  req.session.destroy(() => {
    res.redirect("/login");
  });
}

module.exports = { register, login, logout };
