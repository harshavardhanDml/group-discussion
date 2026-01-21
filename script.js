document.addEventListener("DOMContentLoaded", function () {

  let username = localStorage.getItem("username");
  let messages = JSON.parse(localStorage.getItem("messages")) || [];
  let photos = JSON.parse(localStorage.getItem("photos")) || [];

  const loginBox = document.getElementById("loginBox");
  const discussionBox = document.getElementById("discussionBox");
  const messagesDiv = document.getElementById("messages");
  const photosDiv = document.getElementById("photos");

  // Auto login
  if (username) {
    loginBox.classList.add("hidden");
    discussionBox.classList.remove("hidden");
    renderMessages();
    renderPhotos();
  }

  // Attach functions to window to make onclick work
  window.login = login;
  window.postMessage = postMessage;
  window.deleteMessage = deleteMessage;
  window.postPhoto = postPhoto;
  window.deletePhoto = deletePhoto;

  // ===== FUNCTIONS =====

  function login() {
    const name = document.getElementById("usernameInput").value.trim();
    if (name === "") { alert("Please enter your name"); return; }
    localStorage.setItem("username", name);
    username = name;
    loginBox.classList.add("hidden");
    discussionBox.classList.remove("hidden");
    renderMessages();
    renderPhotos();
  }

  function postMessage() {
    const text = document.getElementById("messageInput").value.trim();
    if (!text) return;
    const msg = { id: Date.now(), user: username, text, time: new Date().toLocaleString() };
    messages.unshift(msg);
    localStorage.setItem("messages", JSON.stringify(messages));
    document.getElementById("messageInput").value = "";
    renderMessages();
  }

  function deleteMessage(id) {
    messages = messages.filter(m => m.id !== id);
    localStorage.setItem("messages", JSON.stringify(messages));
    renderMessages();
  }

  function postPhoto() {
    const url = document.getElementById("photoInput").value.trim();
    if (!url) return;
    const photo = { id: Date.now(), user: username, url };
    photos.unshift(photo);
    localStorage.setItem("photos", JSON.stringify(photos));
    document.getElementById("photoInput").value = "";
    renderPhotos();
  }

  function deletePhoto(id) {
    photos = photos.filter(p => p.id !== id);
    localStorage.setItem("photos", JSON.stringify(photos));
    renderPhotos();
  }

  function renderMessages() {
    messagesDiv.innerHTML = "";
    messages.forEach(m => {
      const div = document.createElement("div");
      div.className = "message";
      let deleteBtn = m.user === username ? `<button class="delete-btn" onclick="deleteMessage(${m.id})">Delete</button>` : "";
      div.innerHTML = `<strong>${m.user}</strong><br>${m.text}<br><span class="time">${m.time}</span>${deleteBtn}`;
      messagesDiv.appendChild(div);
    });
  }

  function renderPhotos() {
    photosDiv.innerHTML = "";
    photos.forEach(p => {
      const card = document.createElement("div");
      card.className = "photo-card";
      let deleteBtn = p.user === username ? `<button class="delete-btn" onclick="deletePhoto(${p.id})">X</button>` : "";
      card.innerHTML = `<img src="${p.url}" alt="photo">${deleteBtn}`;
      photosDiv.appendChild(card);
    });
  }

});
