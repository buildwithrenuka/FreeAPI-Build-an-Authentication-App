const fetch = require("node-fetch");

const BASE_URL = "https://api.freeapi.app/api/v1/users";

/**
 * Register a new user.
 */
async function registerUser({ username, email, password, role }) {
  const res = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password, role }),
  });
  const data = await res.json();
  return { ok: res.ok, status: res.status, data };
}

/**
 * Login an existing user.
 * Returns the Set-Cookie header so we can forward it to the browser.
 */
async function loginUser({ username, password }) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  const cookies = res.headers.raw()["set-cookie"] || [];
  return { ok: res.ok, status: res.status, data, cookies };
}

/**
 * Logout the current user.
 * Forwards the browser's cookie to FreeAPI so the server session is cleared.
 */
async function logoutUser(cookieHeader) {
  const res = await fetch(`${BASE_URL}/logout`, {
    method: "POST",
    headers: { Cookie: cookieHeader || "" },
  });
  const data = await res.json();
  return { ok: res.ok, status: res.status, data };
}

/**
 * Get the currently logged-in user's profile.
 */
async function getCurrentUser(cookieHeader) {
  const res = await fetch(`${BASE_URL}/current-user`, {
    headers: { Cookie: cookieHeader || "" },
  });
  const data = await res.json();
  return { ok: res.ok, status: res.status, data };
}

module.exports = { registerUser, loginUser, logoutUser, getCurrentUser };
