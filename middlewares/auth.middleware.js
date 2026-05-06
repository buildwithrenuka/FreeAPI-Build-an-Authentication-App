/**
 * Redirect to /login if the user is not authenticated.
 */
function requireAuth(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  res.redirect("/login");
}

/**
 * Redirect to /dashboard if the user is already authenticated.
 */
function redirectIfAuth(req, res, next) {
  if (req.session && req.session.user) {
    return res.redirect("/dashboard");
  }
  next();
}

module.exports = { requireAuth, redirectIfAuth };
