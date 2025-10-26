console.log("Digital Detox background loaded");

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (!tab.url) return;

  const { blocklist = [] } = await chrome.storage.local.get("blocklist");
  const shouldBlock = blocklist.some(pattern => matchPattern(tab.url, pattern));

  if (shouldBlock) {
    if (changeInfo.status === "loading") {
      // inject content script early
      try {
        await chrome.scripting.executeScript({
          target: { tabId },
          files: ["content.js"]
        });
        console.log("Injected content.js early for", tab.url);
      } catch (err) {
        console.error("Injection failed", err);
      }
    }
  }
});

// Listen for close-tab requests from content script
chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg.action === "close-tab" && sender.tab?.id) {
    chrome.tabs.remove(sender.tab.id);
  }
});

// Helper to match wildcards
function matchPattern(url, pattern) {
  try {
    const u = new URL(url);
    const urlHost = u.hostname;
    const urlPath = u.pathname + u.search;

    // pattern: "*://*.youtube.com/*"
    const parts = pattern.split("://");
    let hostPattern = parts[1] || parts[0];

    // Remove trailing /* if exists
    if (hostPattern.endsWith("/*")) hostPattern = hostPattern.slice(0, -2);

    // Escape dots, replace * with .*
    hostPattern = hostPattern.replace(/\./g, "\\.").replace(/\*/g, ".*");

    const regex = new RegExp("^" + hostPattern + "$");

    return regex.test(urlHost);
  } catch {
    return false;
  }
}
