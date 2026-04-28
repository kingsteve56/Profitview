const cannedReplies = [
  "Great question. Start by defining trend, entry trigger, stop loss, and a fixed risk per trade.",
  "You can combine RSI with a moving average filter: take longs only above the 200 EMA.",
  "For safer testing, run your strategy on at least 3 market regimes before going live.",
  "Risk tip: cap each trade to 1% account risk and avoid correlated positions.",
];

const form = document.getElementById("chat-form");
const input = document.getElementById("question");
const messages = document.getElementById("messages");

function addMessage(text, role) {
  const p = document.createElement("p");
  p.className = `msg ${role}`;
  p.textContent = `${role === "user" ? "You" : "AI"}: ${text}`;
  messages.appendChild(p);
  messages.scrollTop = messages.scrollHeight;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question) {
    return;
  }

  addMessage(question, "user");

  const index = Math.floor(Math.random() * cannedReplies.length);
  const ai = `${cannedReplies[index]} For deep answers, use the Open ChatGPT button.`;
  setTimeout(() => addMessage(ai, "ai"), 250);

  input.value = "";
});

addMessage("Hello! Ask me any trading question.", "ai");
