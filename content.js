// content.js

if (!document.getElementById("digital-detox-overlay")) {

  // Stop ongoing media
// Immediately stop any existing media
document.querySelectorAll("video, audio").forEach(v => {
  v.pause();
  v.muted = true;
});

// Stop timers, scripts, and loading as soon as possible
window.stop();


  // Create overlay div
  const overlay = document.createElement("div");
  overlay.id = "digital-detox-overlay";
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    background: rgba(0,0,0,0.95);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  // Create iframe for detox UI
  const iframe = document.createElement("iframe");
  iframe.src = chrome.runtime.getURL("detox.html");
  iframe.style.cssText = `
    width: 100%;
    height: 100%;
    border: none;
  `;

  overlay.appendChild(iframe);
  document.documentElement.appendChild(overlay);

  // Listen for messages from iframe
  window.addEventListener("message", (event) => {
    if (event.data.action === "close-tab") {
      chrome.runtime.sendMessage({ action: "close-tab" });
    } else if (event.data.action === "continue") {
      overlay.style.opacity = "0";
      setTimeout(() => overlay.remove(), 300);
    }
  });
}
