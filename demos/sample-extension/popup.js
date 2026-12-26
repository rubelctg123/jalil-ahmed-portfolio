let tabUrl = "";
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const tab = tabs[0];
  tabUrl = tab.url;
  document.getElementById("title").textContent = tab.title;
  chrome.storage.local.get(tabUrl, (data) => {
    if (data[tabUrl]) document.getElementById("note").value = data[tabUrl];
  });
});
document.getElementById("save").onclick = () => {
  const note = document.getElementById("note").value;
  chrome.storage.local.set({ [tabUrl]: note }, () => {
    document.getElementById("msg").textContent = "Saved.";
  });
};
document.getElementById("copy").onclick = async () => {
  await navigator.clipboard.writeText(document.getElementById("title").textContent + "\n" + tabUrl);
  document.getElementById("msg").textContent = "Copied.";
};
