// LOGIN HANDLER
const form = document.getElementById("loginForm");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("errorMsg");
    const btn = document.getElementById("loginBtn");

    // loading effect
    btn.innerText = "Loading...";
    btn.disabled = true;

    setTimeout(() => {
      if (email === "admin@gmail.com" && password === "1234") {
        localStorage.setItem("isLogin", "true");
        window.location.href = "dashboard.html";
      } else {
        errorMsg.classList.remove("d-none");
        btn.innerText = "Login";
        btn.disabled = false;
      }
    }, 1000);
  });
}

// PROTECT DASHBOARD
if (window.location.pathname.includes("dashboard.html")) {
  if (localStorage.getItem("isLogin") !== "true") {
    window.location.href = "index.html";
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("isLogin");
  window.location.href = "index.html";
}

// TOGGLE PASSWORD
function togglePassword() {
  const input = document.getElementById("password");
  input.type = input.type === "password" ? "text" : "password";
}