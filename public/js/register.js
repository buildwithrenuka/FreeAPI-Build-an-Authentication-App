function setLoading(btn, loading, label) {
  btn.disabled = loading;
  btn.innerHTML = loading
    ? `<span class="spinner"></span>${label}`
    : label;
}

async function handleRegister() {
  const username = document.getElementById("username").value.trim();
  const email    = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const role     = document.getElementById("role").value;
  const btn      = document.getElementById("register-btn");

  if (!username || !email || !password) {
    toast("error", "Missing fields", "Please fill all required fields.");
    return;
  }

  setLoading(btn, true, "Creating Account…");

  try {
    const res = await fetch("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password, role }),
    });

    const data = await res.json();

    if (!res.ok) {
      toast("error", "Registration Failed", data.message || "Something went wrong.");
      return;
    }

    toast("success", "Account Created!", "Redirecting to login…");
    setTimeout(() => (window.location.href = "/login"), 1000);
  } catch (err) {
    toast("error", "Network Error", "Could not reach the server.");
  } finally {
    setLoading(btn, false, "Create Account");
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleRegister();
});

document.getElementById("register-btn").addEventListener("click", handleRegister);
