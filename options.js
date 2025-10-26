const input = document.getElementById("site-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("site-list");

async function renderList() {
  const { blocklist = [] } = await chrome.storage.local.get("blocklist");
  list.innerHTML = "";
  blocklist.forEach((site, index) => {
    const li = document.createElement("li");
    li.textContent = site;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className = "remove-btn";
    removeBtn.onclick = async () => {
      const newList = blocklist.filter((_, i) => i !== index);
      await chrome.storage.local.set({ blocklist: newList });
      renderList();
    };

    li.appendChild(removeBtn);
    list.appendChild(li);
  });
}

addBtn.onclick = async () => {
  const site = input.value.trim();
  if (!site) return;
  const { blocklist = [] } = await chrome.storage.local.get("blocklist");
  if (!blocklist.includes(site)) {
    blocklist.push(site);
    await chrome.storage.local.set({ blocklist });
    input.value = "";
    renderList();
  }
};

document.addEventListener("DOMContentLoaded", renderList);
