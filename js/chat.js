// =========================
// CHAT DEMO FUNCTIONALITY
// =========================

const chatInput = document.getElementById("chatInput");
const sendChat = document.getElementById("sendChat");
const chatMessages = document.getElementById("chatMessages");

if (chatInput && sendChat && chatMessages) {
  sendChat.addEventListener("click", sendMessage);

  chatInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      sendMessage();
    }
  });
}

function sendMessage() {
  const message = chatInput.value.trim();

  if (!message) return;

  const userMessage = document.createElement("div");
  userMessage.className = "user-message";
  userMessage.textContent = message;
  chatMessages.appendChild(userMessage);

  chatInput.value = "";

  setTimeout(() => {
    const botMessage = document.createElement("div");
    botMessage.className = "bot-message";
    botMessage.textContent =
      "Thank you! Our travel expert will contact you shortly.";
    chatMessages.appendChild(botMessage);

    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 700);
}