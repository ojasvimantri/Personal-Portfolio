// ==========================================
// TEAMSPHERE - ADVANCED SKILL INTELLIGENCE
// ==========================================

// Skill data
const defaultSkills = [
    { name: "C", category: "Programming", level: 75 },
    { name: "C++", category: "Programming", level: 70 },
    { name: "HTML", category: "Frontend", level: 85 },
    { name: "CSS", category: "Frontend", level: 75 },
    { name: "JavaScript", category: "Frontend", level: 55 },
    { name: "Linear Search", category: "DSA", level: 70 },
    { name: "Bubble Sort", category: "DSA", level: 65 },
    { name: "Git & GitHub", category: "Tools", level: 50 }
];

let skills = JSON.parse(
    localStorage.getItem("teamsphereSkills")
) || defaultSkills.map(skill => ({ ...skill }));

// Six radar axes connected to actual skills
const radarAxes = [
    { label: "C", skill: "C" },
    { label: "HTML", skill: "HTML" },
    { label: "CSS", skill: "CSS" },
    { label: "JavaScript", skill: "JavaScript" },
    { label: "DSA", skill: "Linear Search" },
    { label: "Git", skill: "Git & GitHub" }
];

const roadmap = [
    {
        title: "Programming Fundamentals",
        description: "Strengthen C and C++ concepts, logic building and problem solving."
    },
    {
        title: "Frontend Development",
        description: "Improve HTML, CSS and JavaScript by building responsive websites."
    },
    {
        title: "Data Structures & Algorithms",
        description: "Practice searching, sorting, arrays and important DSA concepts."
    },
    {
        title: "Build Real-World Projects",
        description: "Create practical projects and learn GitHub collaboration."
    }
];

// ==========================================
// SAVE SKILLS
// ==========================================

function saveSkills() {
    localStorage.setItem(
        "teamsphereSkills",
        JSON.stringify(skills)
    );
}

// ==========================================
// UPDATE ONE SKILL
// ==========================================

function updateSkill(name, value) {
    const skill = skills.find(item => item.name === name);

    if (!skill) return;

    skill.level = Math.max(0, Math.min(100, Number(value)));

    saveSkills();
    refreshDashboard();
}

// ==========================================
// DASHBOARD STATISTICS
// ==========================================

function updateDashboard() {
    const average = Math.round(
        skills.reduce((sum, skill) => sum + skill.level, 0) /
        skills.length
    );

    document.getElementById("totalSkills").textContent = skills.length;
    document.getElementById("skillCount").textContent =
        String(skills.length).padStart(2, "0");

    document.getElementById("averageLevel").textContent =
        average + "%";

    document.getElementById("goalCount").textContent =
        String(roadmap.length).padStart(2, "0");
}

// ==========================================
// SKILL CARDS WITH LIVE SLIDERS
// ==========================================

const skillsContainer = document.getElementById("skillsContainer");

function displaySkills(category = "All") {
    skillsContainer.innerHTML = "";

    const filtered = category === "All"
        ? skills
        : skills.filter(skill => skill.category === category);

    filtered.forEach(skill => {
        const card = document.createElement("div");
        card.className = "skill-card";

        card.innerHTML = `
            <div class="skill-top">
                <span class="skill-name">${skill.name}</span>
                <span class="skill-category">${skill.category}</span>
            </div>

            <div class="progress-track">
                <div class="progress-fill skill-progress"
                     style="width:${skill.level}%"></div>
            </div>

            <div class="skill-bottom">
                <span>Current proficiency</span>
                <strong class="skill-value">${skill.level}%</strong>
            </div>

            <div class="skill-control">
                <div class="skill-control-info">
                    <span>Adjust skill level</span>
                    <strong>${skill.level}/100</strong>
                </div>

                <input
                    type="range"
                    min="0"
                    max="100"
                    value="${skill.level}"
                    data-skill="${skill.name}"
                    aria-label="Adjust ${skill.name} skill level"
                >
            </div>
        `;

        skillsContainer.appendChild(card);
    });
}

// Slider interaction
skillsContainer.addEventListener("input", event => {
    if (event.target.type !== "range") return;

    const name = event.target.dataset.skill;
    const value = Number(event.target.value);

    updateSkill(name, value);

    const card = event.target.closest(".skill-card");

    card.querySelector(".skill-value").textContent = value + "%";
    card.querySelector(".skill-control-info strong").textContent =
        value + "/100";

    card.querySelector(".skill-progress").style.width = value + "%";
});

// Category filters
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filter-btn.active")
            ?.classList.remove("active");

        button.classList.add("active");
        displaySkills(button.dataset.category);
    });
});

// ==========================================
// CATEGORY ANALYTICS
// ==========================================

function displayCategoryStats() {
    const categories = [
        "Programming",
        "Frontend",
        "DSA",
        "Tools"
    ];

    const container = document.getElementById("categoryStats");
    container.innerHTML = "";

    categories.forEach(category => {
        const items = skills.filter(
            skill => skill.category === category
        );

        const average = Math.round(
            items.reduce((sum, item) => sum + item.level, 0) /
            items.length
        );

        const row = document.createElement("div");
        row.className = "category-row";

        row.innerHTML = `
            <div class="category-info">
                <span>${category}</span>
                <span>${average}%</span>
            </div>

            <div class="progress-track">
                <div class="progress-fill"
                     style="width:${average}%"></div>
            </div>
        `;

        container.appendChild(row);
    });
}

// ==========================================
// INTERACTIVE RADAR CHART
// ==========================================

const canvas = document.getElementById("skillChart");
const ctx = canvas.getContext("2d");

let chartPoints = [];
let activePoint = -1;

function getSkillValue(skillName) {
    return skills.find(skill => skill.name === skillName)?.level || 0;
}

function drawRadarChart() {
    const rect = canvas.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    if (!width || !height) return;

    const ratio = window.devicePixelRatio || 1;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.30;
    const count = radarAxes.length;

    const dark = document.body.classList.contains("dark-mode");

    const gridColor = dark ? "#526582" : "#dce5f5";
    const textColor = dark ? "#e0e8f7" : "#52617c";

    chartPoints = [];

    // Draw radar grid
    for (let level = 1; level <= 4; level++) {
        ctx.beginPath();

        for (let i = 0; i < count; i++) {
            const angle = Math.PI * 2 * i / count - Math.PI / 2;
            const r = radius * level / 4;

            const x = centerX + Math.cos(angle) * r;
            const y = centerY + Math.sin(angle) * r;

            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }

        ctx.closePath();
        ctx.strokeStyle = gridColor;
        ctx.stroke();
    }

    // Draw axes and calculate draggable points
    radarAxes.forEach((axis, i) => {
        const angle = Math.PI * 2 * i / count - Math.PI / 2;

        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
        ctx.strokeStyle = gridColor;
        ctx.stroke();

        const labelX = centerX + Math.cos(angle) * (radius + 28);
        const labelY = centerY + Math.sin(angle) * (radius + 28);

        ctx.fillStyle = textColor;
        ctx.font = "12px DM Sans";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(axis.label, labelX, labelY);

        const value = getSkillValue(axis.skill);
        const pointRadius = radius * value / 100;

        chartPoints.push({
            x: centerX + Math.cos(angle) * pointRadius,
            y: centerY + Math.sin(angle) * pointRadius,
            angle,
            radius,
            skill: axis.skill
        });
    });

    // Draw filled radar area
    ctx.beginPath();

    chartPoints.forEach((point, i) => {
        if (i === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
    });

    ctx.closePath();
    ctx.fillStyle = "rgba(36, 87, 214, 0.20)";
    ctx.fill();

    ctx.strokeStyle = "#2457d6";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Draw draggable handles
    chartPoints.forEach((point, i) => {
        ctx.beginPath();
        ctx.arc(
            point.x,
            point.y,
            i === activePoint ? 9 : 6,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#ffffff";
        ctx.fill();

        ctx.lineWidth = 3;
        ctx.strokeStyle = "#2457d6";
        ctx.stroke();

        if (i === activePoint) {
            ctx.fillStyle = "#2457d6";
            ctx.font = "bold 11px DM Sans";
            ctx.fillText(
                getSkillValue(point.skill) + "%",
                point.x,
                point.y - 17
            );
        }
    });
}

// ==========================================
// DRAG RADAR POINTS WITH MOUSE / TOUCH
// ==========================================

function getPointerPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };
}

canvas.addEventListener("pointerdown", event => {
    const pointer = getPointerPosition(event);

    let nearest = -1;
    let shortestDistance = 30;

    chartPoints.forEach((point, index) => {
        const distance = Math.hypot(
            pointer.x - point.x,
            pointer.y - point.y
        );

        if (distance < shortestDistance) {
            shortestDistance = distance;
            nearest = index;
        }
    });

    if (nearest !== -1) {
        activePoint = nearest;
        canvas.setPointerCapture(event.pointerId);
        drawRadarChart();
    }
});

canvas.addEventListener("pointermove", event => {
    if (activePoint === -1) return;

    const pointer = getPointerPosition(event);
    const point = chartPoints[activePoint];

    const dx = pointer.x - canvas.clientWidth / 2;
    const dy = pointer.y - canvas.clientHeight / 2;

    const distance = Math.hypot(dx, dy);

    const value = Math.round(
        Math.min(100, Math.max(0, distance / point.radius * 100))
    );

    updateSkill(point.skill, value);

    // Update slider and skill card too
    const slider = [...document.querySelectorAll(
        "#skillsContainer input[type='range']"
    )].find(input => input.dataset.skill === point.skill);

    if (slider) {
        slider.value = value;

        const card = slider.closest(".skill-card");
        card.querySelector(".skill-value").textContent = value + "%";
        card.querySelector(".skill-control-info strong").textContent =
            value + "/100";
        card.querySelector(".skill-progress").style.width = value + "%";
    }

    refreshDashboard();
});

function stopDragging() {
    if (activePoint !== -1) {
        activePoint = -1;
        drawRadarChart();
    }
}

canvas.addEventListener("pointerup", stopDragging);
canvas.addEventListener("pointercancel", stopDragging);
canvas.addEventListener("lostpointercapture", stopDragging);

// ==========================================
// LEARNING ROADMAP
// ==========================================

const roadmapContainer = document.getElementById("roadmapContainer");

let completedTasks = JSON.parse(
    localStorage.getItem("teamsphereRoadmap") || "[]"
);

function displayRoadmap() {
    roadmapContainer.innerHTML = "";

    roadmap.forEach((item, index) => {
        const completed = completedTasks.includes(index);

        const card = document.createElement("div");
        card.className = "roadmap-card";

        if (completed) card.classList.add("completed");

        card.innerHTML = `
            <div class="roadmap-number">0${index + 1}</div>

            <div class="roadmap-details">
                <h3>${item.title}</h3>
                <p>${item.description}</p>

                <label>
                    <input type="checkbox"
                           class="roadmap-checkbox"
                           data-index="${index}"
                           ${completed ? "checked" : ""}>
                    ${completed ? "Completed" : "Mark as completed"}
                </label>
            </div>
        `;

        roadmapContainer.appendChild(card);
    });

    updateRoadmapProgress();
}

function updateRoadmapProgress() {
    const percentage = Math.round(
        completedTasks.length / roadmap.length * 100
    );

    document.getElementById("completedGoals").textContent =
        completedTasks.length;

    document.getElementById("goalProgress").textContent =
        percentage + "%";

    document.getElementById("roadmapPercentage").textContent =
        percentage + "%";

    document.getElementById("roadmapBar").style.width =
        percentage + "%";
}

roadmapContainer.addEventListener("change", event => {
    if (!event.target.matches(".roadmap-checkbox")) return;

    const index = Number(event.target.dataset.index);

    if (event.target.checked) {
        if (!completedTasks.includes(index)) {
            completedTasks.push(index);
        }
    } else {
        completedTasks = completedTasks.filter(item => item !== index);
    }

    localStorage.setItem(
        "teamsphereRoadmap",
        JSON.stringify(completedTasks)
    );

    displayRoadmap();
});

// ==========================================
// THEME SWITCH
// ==========================================

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    document.body.classList.toggle("dark-mode", theme === "dark");

    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";

    localStorage.setItem("teamsphereTheme", theme);

    drawRadarChart();
}

applyTheme(
    localStorage.getItem("teamsphereTheme") || "light"
);

themeToggle.addEventListener("click", () => {
    const dark = document.body.classList.contains("dark-mode");

    applyTheme(dark ? "light" : "dark");
});

// ==========================================
// REFRESH ALL LIVE ANALYTICS
// ==========================================

function refreshDashboard() {
    updateDashboard();
    displayCategoryStats();
    drawRadarChart();
}

// ==========================================
// INITIALIZE
// ==========================================

updateDashboard();
displaySkills();
displayCategoryStats();
displayRoadmap();

requestAnimationFrame(drawRadarChart);

window.addEventListener("resize", drawRadarChart);
