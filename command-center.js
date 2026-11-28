const mainSearch = document.getElementById("mainSearch");
const quickCards = [...document.querySelectorAll(".quick-card")];
const memberCards = [...document.querySelectorAll(".member-card")];
const allCards = [...quickCards, ...memberCards];
const filters = document.querySelectorAll(".filter");
const emptyState = document.getElementById("emptyState");

let activeFilter = "all";

// Main search and category filters
function filterCards() {
    const query = mainSearch.value.toLowerCase().trim();
    let visibleCount = 0;

    allCards.forEach(card => {
        const category = card.dataset.category;
        const searchData = (
            card.dataset.search + " " + card.innerText
        ).toLowerCase();

        const matchesQuery = searchData.includes(query);
        const matchesCategory =
            activeFilter === "all" || category === activeFilter;

        const visible = matchesQuery && matchesCategory;

        card.style.display = visible ? "flex" : "none";

        if (visible) visibleCount++;
    });

    emptyState.hidden = visibleCount !== 0;
}

mainSearch.addEventListener("input", filterCards);

filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(item => item.classList.remove("active"));

        button.classList.add("active");
        activeFilter = button.dataset.filter;

        filterCards();
    });
});

// Theme toggle
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("teamsphere-theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeToggle.textContent = isDark ? "☀" : "☾";

    localStorage.setItem(
        "teamsphere-theme",
        isDark ? "dark" : "light"
    );
});

// Command Palette
const overlay = document.getElementById("paletteOverlay");
const paletteSearch = document.getElementById("paletteSearch");
const closePalette = document.getElementById("closePalette");
const paletteResults = document.getElementById("paletteResults");

let selectedIndex = 0;

function getResults() {
    return [...paletteResults.querySelectorAll("a")]
        .filter(item => item.style.display !== "none");
}

function updateSelection() {
    const results = getResults();

    results.forEach((item, index) => {
        item.classList.toggle("selected", index === selectedIndex);
    });

    if (results[selectedIndex]) {
        results[selectedIndex].scrollIntoView({
            block: "nearest"
        });
    }
}

function openPalette() {
    overlay.classList.add("show");
    paletteSearch.value = "";
    selectedIndex = 0;

    filterPalette();

    setTimeout(() => paletteSearch.focus(), 50);
}

function hidePalette() {
    overlay.classList.remove("show");
}

function filterPalette() {
    const query = paletteSearch.value.toLowerCase().trim();

    [...paletteResults.querySelectorAll("a")].forEach(item => {
        const text = (
            item.dataset.search + " " + item.innerText
        ).toLowerCase();

        item.style.display = text.includes(query) ? "flex" : "none";
    });

    selectedIndex = 0;
    updateSelection();
}

document.addEventListener("keydown", event => {

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPalette();
    }

    if (event.key === "Escape") {
        hidePalette();
    }

    if (!overlay.classList.contains("show")) return;

    const results = getResults();

    if (event.key === "ArrowDown") {
        event.preventDefault();
        selectedIndex = (selectedIndex + 1) % Math.max(results.length, 1);
        updateSelection();
    }

    if (event.key === "ArrowUp") {
        event.preventDefault();
        selectedIndex =
            (selectedIndex - 1 + results.length) % Math.max(results.length, 1);
        updateSelection();
    }

    if (event.key === "Enter" && results[selectedIndex]) {
        results[selectedIndex].click();
    }
});

paletteSearch.addEventListener("input", filterPalette);

closePalette.addEventListener("click", hidePalette);

overlay.addEventListener("click", event => {
    if (event.target === overlay) {
        hidePalette();
    }
});

// Open command palette using shortcut badge
document.querySelector(".shortcut").addEventListener("click", openPalette);

// Remember recent page visits
const currentPage = "Command Center";
const recentPages = JSON.parse(
    localStorage.getItem("teamsphere-recent") || "[]"
);

const updatedPages = [
    currentPage,
    ...recentPages.filter(page => page !== currentPage)
].slice(0, 5);

localStorage.setItem(
    "teamsphere-recent",
    JSON.stringify(updatedPages)
);
