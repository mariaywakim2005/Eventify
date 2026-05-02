const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

// toggle
showRegister?.addEventListener("click", () => {
  loginForm.style.display = "none";
  registerForm.style.display = "block";
});

showLogin?.addEventListener("click", () => {
  registerForm.style.display = "none";
  loginForm.style.display = "block";
});

// helpers
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// LOGIN
loginForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value.trim();

  const user = getUsers().find(u =>
    u.username === username && u.password === password
  );

  if (!user) {
    alert("Invalid login. Please register.");
    loginForm.style.display = "none";
    registerForm.style.display = "block";
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));

  alert("Login successful!");
  window.location.href = "events.html";
});

// REGISTER
registerForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("register-username").value.trim();
  const email = document.getElementById("register-email").value.trim();
  const password = document.getElementById("register-password").value.trim();

  let users = getUsers();

  if (users.find(u => u.username === username)) {
    alert("User exists. Please login.");
    registerForm.style.display = "none";
    loginForm.style.display = "block";
    return;
  }

  users.push({ username, email, password });
  saveUsers(users);

  alert("Registered successfully!");
  registerForm.style.display = "none";
  loginForm.style.display = "block";
});