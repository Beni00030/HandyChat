import { io } from "socket.io-client";

const socket = io("http://10.10.1.64:3000");

let username = '';
let currentUser = '';
let users = [];

socket.on("userlist", (list) => {
  users = list;
  renderUsers();
});

function setUsername() {
  username = document.getElementById('username').value;
  if (!username || username == "") return;
  socket.emit("login", { username });
  document.getElementById('loginButton').disabled = true;
}

function renderUsers() {
  const html = users
    .filter(u => u !== username)
    .map(u => `<tr onclick="openChat('${u}')"><td>${u}</td></tr>`).join('');
  document.getElementById('users').innerHTML = `<table>${html}</table>`;
}

function openChat(msg) {
  currentUser = msg.to;
  document.getElementById('chatWith').innerText = 'Chat with ' + msg.to;
  document.getElementById('chat').style.display = 'block';
  document.getElementById('messages').innerHTML = '';
}

function sendMessage() {
  const input = document.getElementById('msg');
  if (!input.value || input.value == "") return;

  socket.emit("message", {
    name: username,
    to: currentUser,
    message: input.value
  });

  document.getElementById('messages').innerHTML += `<div><b>${username}:</b> ${input.value}</div>`;
  input.value = '';
}

socket.on("message", (msg) => {
  if (msg.to === username) {
    openChat(msg.from);
  }
});

// expose functions to HTML
window.setUsername = setUsername;
window.sendMessage = sendMessage;
window.openChat = openChat;
