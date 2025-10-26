const timerEl = document.getElementById("timer-el");
const buttons = document.getElementById("buttons");
const pointsEl = document.getElementById("points-el");

let timer = 10;
let countdown;
let points = 0;

// Load points from storage
chrome.storage.local.get(["points"], (data) => {
  points = data.points ?? 100;
  updatePoints();
});

startCountdown();

function startCountdown() {
  timerEl.textContent = timer;
  countdown = setInterval(() => {
    timer--;
    timerEl.textContent = timer;
    if (timer <= 0) {
      clearInterval(countdown);
      showButtons();
    }
  }, 1000);
}

function showButtons() {
  buttons.innerHTML = `
    <button id="leave-btn">Leave</button>
    <button id="continue-btn">Continue?</button>
  `;

  document.getElementById("leave-btn").addEventListener("click", handleLeave);
  document.getElementById("continue-btn").addEventListener("click", handleContinue);
}

function handleLeave() {
  window.parent.postMessage({ action: "close-tab" }, "*");
}

function handleContinue() {
  points = Math.max(0, points - 10);
  updatePoints();
  window.parent.postMessage({ action: "continue" }, "*");
}

function updatePoints() {
  chrome.storage.local.set({ points });
  pointsEl.textContent = `Points: ${points}`;
}
