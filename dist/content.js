function saveHighlight(selectedText) {
  try {
    chrome.storage.local.get(["highlights"], (result) => {
      let highlights = result.highlights || [];
      highlights.push(selectedText);

      chrome.storage.local.set({ highlights: highlights });
    });
  } catch (error) {
    console.log("Storage error:", error);
  }
}

document.addEventListener("mouseup", () => {
  let selectedText = window.getSelection().toString();

  if (selectedText.length > 0) {
    let save = confirm("Save Highlight?");
    if (save) {
      saveHighlight(selectedText);
    }
  }
});