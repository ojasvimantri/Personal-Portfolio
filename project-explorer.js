/* ==================================
   PROJECT EXPLORER
================================== */

// Abhi koi completed project add nahi kiya hai.
// Jab project complete ho, is array mein details add karna.

const projects = [];

/*
Example project format:

{
    name: "My Portfolio",
    member: "Ojasvi Mantri",
    category: "Web Development",
    technology: "HTML, CSS, JavaScript",
    description: "A personal portfolio website."
}
*/


// ==================================
// PROJECT SEARCH, FILTER & SORT
// ==================================

const searchInput = document.getElementById("searchInput");
const memberFilter = document.getElementById("memberFilter");
const sortFilter = document.getElementById("sortFilter");

const projectGrid = document.getElementById("projectGrid");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");

function displayProjects() {
    let filteredProjects = [...projects];

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedMember = memberFilter.value;
    const selectedSort = sortFilter.value;

    // Search
    filteredProjects = filteredProjects.filter(project => {
        const searchableText =
            `${project.name} ${project.member} ${project.category} ${project.technology} ${project.description}`.toLowerCase();

        return searchableText.includes(searchText);
    });

    // Member filter
    if (selectedMember !== "all") {
        filteredProjects = filteredProjects.filter(
            project => project.member === selectedMember
        );
    }

    // Sorting
    if (selectedSort === "name") {
        filteredProjects.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (selectedSort === "member") {
        filteredProjects.sort((a, b) =>
            a.member.localeCompare(b.member)
        );
    }

    projectGrid.innerHTML = "";

    resultCount.textContent =
        `${filteredProjects.length} Projects`;

    emptyState.style.display =
        filteredProjects.length === 0 ? "block" : "none";

    filteredProjects.forEach(project => {
        const card = document.createElement("div");
        card.className = "project-card";

        const title = document.createElement("h3");
        title.textContent = project.name;

        const description = document.createElement("p");
        description.textContent = project.description;

        const member = document.createElement("span");
        member.textContent = project.member;

        const technology = document.createElement("p");
        technology.textContent = project.technology;

        card.append(title, description, technology, member);
        projectGrid.appendChild(card);
    });
}

searchInput.addEventListener("input", displayProjects);
memberFilter.addEventListener("change", displayProjects);
sortFilter.addEventListener("change", displayProjects);

document.getElementById("projectCount").textContent =
    String(projects.length).padStart(2, "0");

displayProjects();


// ==================================
// DEMO LAB TAB SWITCHING
// ==================================

const demoTabs = document.querySelectorAll(".demo-tab");

demoTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        demoTabs.forEach(item => item.classList.remove("active"));
        tab.classList.add("active");

        document.getElementById("linearDemo").classList.add("hidden");
        document.getElementById("bubbleDemo").classList.add("hidden");

        if (tab.dataset.demo === "linear") {
            document.getElementById("linearDemo").classList.remove("hidden");
        } else {
            document.getElementById("bubbleDemo").classList.remove("hidden");
        }
    });
});


// ==================================
// HELPER: READ ARRAY
// ==================================

function readArray(inputId) {
    const raw = document.getElementById(inputId).value.trim();

    if (!raw) {
        alert("Please enter array elements.");
        return null;
    }

    const values = raw.split(",").map(value => value.trim());

    if (values.some(value => value === "")) {
        alert("Please enter valid comma-separated numbers.");
        return null;
    }

    const array = values.map(Number);

    if (array.some(value => !Number.isFinite(value))) {
        alert("Only valid numbers are allowed.");
        return null;
    }

    if (array.length > 20) {
        alert("Please enter a maximum of 20 elements.");
        return null;
    }

    return array;
}


// ==================================
// HELPER: DISPLAY ARRAY
// ==================================

function renderArray(containerId, array, classes = {}) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    array.forEach((value, index) => {
        const item = document.createElement("div");
        item.className = "array-item";
        item.textContent = value;

        if (classes[index]) {
            item.classList.add(classes[index]);
        }

        container.appendChild(item);
    });
}


// ==================================
// LINEAR SEARCH VISUALIZER
// ==================================

const runLinear = document.getElementById("runLinear");

runLinear.addEventListener("click", () => {
    const array = readArray("linearArray");

    if (!array) return;

    const targetInput = document.getElementById("linearTarget");
    const target = Number(targetInput.value);

    if (targetInput.value.trim() === "" || !Number.isFinite(target)) {
        alert("Please enter a valid target number.");
        return;
    }

    runLinear.disabled = true;
    runLinear.textContent = "Searching...";

    const status = document.getElementById("linearStatus");
    const steps = document.getElementById("linearSteps");

    let index = 0;
    let found = false;
    let checks = 0;

    steps.textContent = "Starting Linear Search...";
    renderArray("linearOutput", array);

    const timer = setInterval(() => {
        const classes = {};

        if (index < array.length) {
            classes[index] = "current";
            renderArray("linearOutput", array, classes);

            checks++;

            status.textContent =
                `Step ${checks}: Checking index ${index} — value ${array[index]}`;

            steps.textContent =
                `Is ${array[index]} equal to ${target}?`;

            if (array[index] === target) {
                found = true;
                clearInterval(timer);

                classes[index] = "found";
                renderArray("linearOutput", array, classes);

                status.textContent =
                    `✓ Target ${target} found at index ${index}!`;

                steps.textContent =
                    `Search completed. Total comparisons: ${checks}.`;

                runLinear.disabled = false;
                runLinear.textContent = "▶ Run Linear Search";
                return;
            }

            index++;
        } else {
            clearInterval(timer);

            status.textContent =
                `✕ Target ${target} not found in the array.`;

            steps.textContent =
                `Search completed. Total comparisons: ${checks}.`;

            renderArray("linearOutput", array);

            runLinear.disabled = false;
            runLinear.textContent = "▶ Run Linear Search";
        }
    }, 700);
});


// ==================================
// BUBBLE SORT VISUALIZER
// ==================================

const runBubble = document.getElementById("runBubble");

runBubble.addEventListener("click", () => {
    const array = readArray("bubbleArray");

    if (!array) return;

    runBubble.disabled = true;
    runBubble.textContent = "Sorting...";

    const status = document.getElementById("bubbleStatus");
    const steps = document.getElementById("bubbleSteps");

    let i = 0;
    let j = 0;
    let comparisons = 0;
    let swaps = 0;

    renderArray("bubbleOutput", array);

    status.textContent = "Starting Bubble Sort...";
    steps.textContent = "Comparing adjacent elements.";

    const timer = setInterval(() => {
        if (i >= array.length - 1) {
            clearInterval(timer);

            renderArray(
                "bubbleOutput",
                array,
                Object.fromEntries(array.map((_, index) => [index, "sorted"]))
            );

            status.textContent = "✓ Array sorted successfully!";
            steps.textContent =
                `Total comparisons: ${comparisons} | Total swaps: ${swaps}`;

            runBubble.disabled = false;
            runBubble.textContent = "▶ Start Bubble Sort";
            return;
        }

        if (j >= array.length - i - 1) {
            i++;
            j = 0;
            return;
        }

        comparisons++;

        const classes = {
            [j]: "comparing",
            [j + 1]: "comparing"
        };

        if (array[j] > array[j + 1]) {
            const temp = array[j];
            array[j] = array[j + 1];
            array[j + 1] = temp;

            swaps++;

            status.textContent =
                `Swapped ${array[j + 1]} and ${array[j]}`;

            steps.textContent =
                `Comparison ${comparisons} | Swap ${swaps}`;
        } else {
            status.textContent =
                `${array[j]} and ${array[j + 1]} are already in order.`;

            steps.textContent =
                `Comparison ${comparisons} | No swap needed.`;
        }

        renderArray("bubbleOutput", array, classes);

        j++;
    }, 650);
});

// ==================================
// DARK / LIGHT MODE TOGGLE
// ==================================

const themeToggle = document.getElementById("themeToggle");

// Load previously selected theme
const savedTheme = localStorage.getItem("teamsphere-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
}

updateThemeButton();

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem(
        "teamsphere-theme",
        isDark ? "dark" : "light"
    );

    updateThemeButton();
});
