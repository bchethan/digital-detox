document.getElementById("open-settings").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});

document.getElementById("block-current").addEventListener("click", async () => {
  // Get current active tab
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url) return;

  // Extract domain
  const url = new URL(tab.url);
  const pattern = `*://${url.hostname}/*`;

  // Get current blocklist
  const { blocklist = [] } = await chrome.storage.local.get("blocklist");

  if (!blocklist.includes(pattern)) {
    blocklist.push(pattern);
    await chrome.storage.local.set({ blocklist });
    alert(`Added to blocklist: ${pattern}`);
  } else {
    alert(`Already in blocklist: ${pattern}`);
  }
});
