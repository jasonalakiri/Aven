console.log("App Loaded");

// 
function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const logForm = document.getElementById("logForm");
logForm.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("Logged for", getToday());
});

const tabs = document.getElementById("tabs");
const tabButtons = Array.from(tabs.querySelectorAll("[data-tab]"));
const panels = document.querySelectorAll("[data-panel]");

// Update navigation state
function activateTab(tabName) {
  const hasMatchingPanel = Array.from(panels).some(function (panel) {
    return panel.dataset.panel === tabName;
  });
  if (!hasMatchingPanel) return;

  panels.forEach(function (panel) {
    panel.hidden = panel.dataset.panel !== tabName;
  });

  tabButtons.forEach(function (button) {
    const isSelected = button.dataset.tab === tabName;
    button.setAttribute("aria-selected", String(isSelected));
    button.tabIndex = isSelected ? 0 : -1;
  });
}

tabs.addEventListener("click", function (event) {
  const clickedButton = event.target.closest("button[data-tab]");
  if (!clickedButton || !tabs.contains(clickedButton)) return;
  activateTab(clickedButton.dataset.tab);
});

// ARIA tabs use arrow keys, Home and End to move between buttons
tabs.addEventListener("keydown", function (event) {
  const currentIndex = tabButtons.indexOf(event.target);
  if (currentIndex === -1) return;

  let nextIndex;
  if (event.key === "ArrowRight") {
    nextIndex = (currentIndex + 1) % tabButtons.length;
  } else if (event.key === "ArrowLeft") {
    nextIndex = (currentIndex - 1 + tabButtons.length) % tabButtons.length;
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = tabButtons.length - 1;
  } else {
    return;
  }

  event.preventDefault();
  tabButtons[nextIndex].focus();
  activateTab(tabButtons[nextIndex].dataset.tab);
});

// Initialize the page before the user makes the first click.
activateTab("today");