// MODE SWITCH
let isLogin = true;

// Toggle between Login & Register
function toggleForm() {
  isLogin = !isLogin;

  document.getElementById("form-title").innerText = isLogin ? "Login" : "Register";
  document.getElementById("auth-btn").innerText = isLogin ? "Login" : "Register";

  document.getElementById("toggle-text").innerHTML = isLogin
    ? `Don't have an account? <span onclick="toggleForm()">Register</span>`
    : `Already have an account? <span onclick="toggleForm()">Login</span>`;
}

// Handle Login / Register
function handleAuth() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  // Get users from localStorage
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // 🔐 LOGIN
  if (isLogin) {
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      alert("Login successful!");
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid email or password");
    }
  }

  // 📝 REGISTER
  else {
    const exists = users.find(u => u.email === email);

    if (exists) {
      alert("User already exists");
      return;
    }

    const newUser = { email, password };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful! Please login.");
    toggleForm();
  }
}