function setLoading(btn, loading, label) {
  btn.disabled = loading;
  btn.innerHTML = loading
    ? `<span class="spinner"></span>${label}`
    : label;
}

async function handleLogin() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const btn = document.getElementById("login-btn");

  if (!username || !password) {
    toast("error", "Missing fields", "Please enter username and password.");
    return;
  }

  setLoading(btn, true, "Signing In…");

  try {
    const res = await fetch("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      toast("error", "Login Failed", data.message || "Invalid credentials.");
      return;
    }

    toast("success", "Welcome back!", "Redirecting to dashboard…");
    setTimeout(() => (window.location.href = "/dashboard"), 800);
  } catch (err) {
    toast("error", "Network Error", "Could not reach the server.");
  } finally {
    setLoading(btn, false, "Sign In");
  }
}

// Submit on Enter key
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleLogin();
});

document.getElementById("login-btn").addEventListener("click", handleLogin);
