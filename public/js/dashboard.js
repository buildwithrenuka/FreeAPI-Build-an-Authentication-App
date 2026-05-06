function setLoading(btn, loading, label) {
  btn.disabled = loading;
  btn.innerHTML = loading
    ? `<span class="spinner"></span>${label}`
    : label;
}

async function handleLogout() {
  const btn = document.getElementById("logout-btn");
  setLoading(btn, true, "Signing Out…");

  try {
    const res = await fetch("/auth/logout", { method: "POST" });

    if (res.redirected) {
      window.location.href = res.url;
      return;
    }

    // Fallback: manual redirect
    window.location.href = "/login";
  } catch (err) {
    toast("error", "Network Error", "Could not reach the server.");
    setLoading(btn, false, "Sign Out");
  }
}

document.getElementById("logout-btn").addEventListener("click", handleLogout);
