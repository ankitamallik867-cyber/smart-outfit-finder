// CHECK LOGIN
const user = JSON.parse(localStorage.getItem("currentUser"));
if (!user) {
  window.location.href = "login.html";
}

// SHOW USER
window.onload = () => {
  document.querySelector("h1").innerText = `Welcome, ${user.email} 👋`;
  loadSavedOutfits();
};

// LOGOUT
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// 🎯 AI OUTFIT GENERATOR
function generateOutfit() {
  const occasion = document.getElementById("occasion").value;
  const weather = document.getElementById("weather").value;
  const result = document.getElementById("result");

  if (!occasion || !weather) {
    result.innerHTML = "<p>Please select both fields</p>";
    return;
  }

  let outfit = {
    name: "",
    image: ""
  };

  // Smart combinations
  if (occasion === "Casual" && weather === "Hot") {
    outfit = {
      name: "T-shirt + Shorts + Sneakers",
      image: "assets/images/casual.jpg"
    };
  } 
  else if (occasion === "Formal" && weather === "Cold") {
    outfit = {
      name: "Suit + Coat + Boots",
      image: "assets/images/formal.jpg"
    };
  } 
  else if (occasion === "Party") {
    outfit = {
      name: "Stylish Shirt + Jacket + Jeans",
      image: "assets/images/party.jpg"
    };
  } 
  else {
    outfit = {
      name: "Smart Casual Outfit",
      image: "assets/images/casual.jpg"
    };
  }

  // Show card
  result.innerHTML = `
    <div class="result-card">
      <img src="${outfit.image}">
      <h3>${outfit.name}</h3>
      <button onclick='saveOutfit(${JSON.stringify(outfit)})'>❤️ Save</button>
    </div>
  `;
}

// ❤️ SAVE OUTFIT
function saveOutfit(outfit) {
  let saved = JSON.parse(localStorage.getItem("savedOutfits")) || [];
  saved.push(outfit);
  localStorage.setItem("savedOutfits", JSON.stringify(saved));

  loadSavedOutfits();
}

// LOAD SAVED
function loadSavedOutfits() {
  const container = document.getElementById("savedContainer");
  const saved = JSON.parse(localStorage.getItem("savedOutfits")) || [];

  container.innerHTML = "";

  saved.forEach(item => {
    const div = document.createElement("div");
    div.className = "result-card";

    div.innerHTML = `
      <img src="${item.image}">
      <h3>${item.name}</h3>
    `;

    container.appendChild(div);
  });
}