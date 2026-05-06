/**
 * Show a toast notification.
 * @param {'success'|'error'} type
 * @param {string} title
 * @param {string} msg
 */
function toast(type, title, msg) {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.innerHTML = `
    <div class="toast-icon">${type === "success" ? "✓" : "✕"}</div>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${msg}</div>
    </div>`;
  container.appendChild(el);

  setTimeout(() => {
    el.classList.add("toast-out");
    setTimeout(() => el.remove(), 300);
  }, 3500);
}

/**
 * Toggle password visibility
 */
function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  const isPassword = input.type === "password";
  input.type = isPassword ? "text" : "password";
  btn.style.color = isPassword ? "var(--accent2)" : "var(--text-muted)";
}
