const menu = document.querySelector(".menu-icon");
const navigation = document.querySelector(".site-nav");

menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("click", (event) => {
  if (!navigation.contains(event.target) || event.target.closest(".page-link")) {
    menu.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    menu.setAttribute("aria-expanded", "false");
    menu.focus();
  }
});

const showSelected = document.getElementById("show-selected-btn");
const showAll = document.getElementById("show-all-btn");
document.getElementById("pub-filters").hidden = false;

function filterPublications(selectedOnly) {
  for (const publication of document.querySelectorAll(".pub")) {
    publication.hidden = selectedOnly && publication.dataset.selected !== "true";
  }
  showSelected.setAttribute("aria-pressed", selectedOnly);
  showAll.setAttribute("aria-pressed", !selectedOnly);
}

showSelected.addEventListener("click", () => filterPublications(true));
showAll.addEventListener("click", () => filterPublications(false));

const themeToggle = document.getElementById("theme-toggle");
themeToggle.hidden = false;
themeToggle.addEventListener("click", () => {
  themeToggle.setAttribute("aria-pressed", document.body.classList.toggle("dark"));
});

const backToTop = document.querySelector(".back-to-top");
function updateBackToTop() {
  backToTop.classList.toggle("visible", window.scrollY > 220);
}
window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();

// Keep project links usable even when GitHub's public API is unavailable.
async function addRepoStats(card) {
  const url = new URL(card.querySelector(".repo-link").href);
  try {
    const response = await fetch("https://api.github.com/repos" + url.pathname);
    if (!response.ok) return;
    const data = await response.json();
    for (const [label, icon, path, count] of [
      ["Star", "star", "/stargazers", data.stargazers_count],
      ["Fork", "fork", "/network/members", data.forks_count],
    ]) {
      if (!Number.isInteger(count)) continue;
      const link = document.createElement("a");
      link.href = url.href + path;
      link.target = "_blank";
      link.rel = "noopener";
      const symbol = document.createElement("i");
      symbol.className = "fa fa-" + icon;
      symbol.setAttribute("aria-hidden", "true");
      link.append(symbol, label + " " + count);
      card.querySelector(".meta").append(link);
    }
  } catch {
    // Offline visitors still see the static project details.
  }
}

document.querySelectorAll(".github-card").forEach(addRepoStats);
