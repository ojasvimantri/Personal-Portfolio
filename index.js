/* =========================================
   TEAMSPHERE - INTERACTIVE JAVASCRIPT
========================================= */

// ========================================
// 1. TEAM DATA
// ========================================

const members = [
    {
        name: "Ojasvi",
        fullName: "Ojasvi Mantri",
        skills: ["C", "C++", "HTML", "CSS", "JavaScript"],
        learning: "JavaScript, Frontend Development, DSA",
        activity: "Exploring frontend development and programming."
    },
    {
        name: "Riya",
        fullName: "Riya Sharma",
        skills: [],
        learning: "Add current learning",
        activity: "Add current activity."
    },
    {
        name: "Niharika",
        fullName: "Niharika Soni",
        skills: [],
        learning: "Add current learning",
        activity: "Add current activity."
    },
    {
        name: "Rashi",
        fullName: "Rashi Jain",
        skills: [],
        learning: "Add current learning",
        activity: "Add current activity."
    }
];

// ========================================
// 2. SKILL DATA
// ========================================

const skillData = [
    { name: "C", category: "programming", icon: "fa-solid fa-code" },
    { name: "C++", category: "programming", icon: "fa-solid fa-laptop-code" },
    { name: "HTML", category: "frontend", icon: "fa-brands fa-html5" },
    { name: "CSS", category: "frontend", icon: "fa-brands fa-css3-alt" },
    { name: "JavaScript", category: "frontend", icon: "fa-brands fa-js" },
    { name: "Git", category: "tools", icon: "fa-brands fa-git-alt" },
    { name: "GitHub", category: "tools", icon: "fa-brands fa-github" }
];

let selectedCategory = "all";
let selectedMember = "all";

// ========================================
// 3. RENDER SKILLS
// ========================================

function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;

    const filtered = skillData.filter(skill => {
        const categoryMatch =
            selectedCategory === "all" ||
            skill.category === selectedCategory;

        const matchingMembers = members.filter(member =>
            member.skills.includes(skill.name)
        );

        const memberMatch = selectedMember === "all"
            ? matchingMembers.length > 0
            : matchingMembers.some(member =>
                member.name === selectedMember
            );

        return categoryMatch && memberMatch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-projects">
                <i class="fa-solid fa-circle-info"></i>
                <h3>No verified skills added yet</h3>
                <p>Update the member skill information to display it here.</p>
            </div>`;
        return;
    }

    grid.innerHTML = filtered.map(skill => {
        const people = members
            .filter(member => member.skills.includes(skill.name))
            .map(member => member.name)
            .join(", ");

        return `
            <div class="skill-card">
                <div class="skill-icon">
                    <i class="${skill.icon}"></i>
                </div>
                <div>
                    <h3>${skill.name}</h3>
                    <p>Known by: ${people}</p>
                </div>
            </div>`;
    }).join("");
}

// Category filters
document.querySelectorAll("#skillFilters .filter-btn")
    .forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll("#skillFilters .filter-btn")
                .forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");
            selectedCategory = button.dataset.category;
            renderSkills();
        });
    });

// Member filter
document.getElementById("memberFilter")
    .addEventListener("change", event => {
        selectedMember = event.target.value;
        renderSkills();
    });

renderSkills();

// ========================================
// 4. LEARNING JOURNEY
// ========================================

// Replace sample milestones with your team's
// actual dates and achievements.

const milestones = [
    {
        date: "2025",
        title: "Programming Foundations",
        description: "Started exploring programming concepts and building a foundation in computer science.",
        status: "completed"
    },
    {
        date: "2026",
        title: "Frontend Development",
        description: "Learning HTML, CSS and JavaScript while developing practical web development skills.",
        status: "ongoing"
    },
    {
        date: "2026",
        title: "TeamSphere Development",
        description: "Collaborating as a team to develop a shared developer portfolio platform.",
        status: "ongoing"
    },
    {
        date: "UPCOMING",
        title: "Advanced Projects",
        description: "Planning to explore more advanced development concepts and build new projects.",
        status: "upcoming"
    }
];

function renderTimeline() {
    const timeline = document.getElementById("timeline");

    timeline.innerHTML = milestones.map(item => `
        <div class="timeline-item reveal">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-meta">
                    <span>${item.date}</span>
                    <span class="status ${item.status}">
                        ${item.status.toUpperCase()}
                    </span>
                </div>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
        </div>
    `).join("");
}

renderTimeline();

// ========================================
// 5. PROJECT SHOWCASE
// ========================================

// Add actual projects here when available.

const projects = [
    // Example:
    // {
    //   title: "Canteen Management System",
    //   category: "cpp",
    //   description: "A console-based canteen management application.",
    //   tech: ["C++", "OOP"],
    //   icon: "fa-solid fa-utensils",
    //   link: "project-link"
    // }
];

function renderProjects(category = "all") {
    const grid = document.getElementById("projectsGrid");

    const filtered = category === "all"
        ? projects
        : projects.filter(project => project.category === category);

    if (!filtered.length) {
        grid.innerHTML = `
            <div class="empty-projects">
                <i class="fa-solid fa-folder-open" style="font-size:30px;color:var(--primary)"></i>
                <h3 style="margin:15px 0 8px">Projects Coming Soon</h3>
                <p>Our project showcase will be updated as we build and complete new projects.</p>
            </div>`;
        return;
    }

    grid.innerHTML = filtered.map(project => `
        <article class="project-card">
            <div class="project-visual">
                <i class="${project.icon}"></i>
            </div>
            <div class="project-body">
                <span class="project-category">${project.category.toUpperCase()}</span>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(item => `<span>${item}</span>`).join("")}
                </div>
                <a href="${project.link}" class="project-link">
                    View Project ↗
                </a>
            </div>
        </article>
    `).join("");
}

document.querySelectorAll(".project-filters .filter-btn")
    .forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".project-filters .filter-btn")
                .forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");
            renderProjects(button.dataset.project);
        });
    });

renderProjects();

// ========================================
// 6. LIVE TEAM ACTIVITY
// ========================================

function renderActivity() {
    const grid = document.getElementById("activityGrid");

    const activities = [
        {
            icon: "fa-solid fa-code",
            title: "Currently Learning",
            description: "Exploring programming concepts and strengthening technical foundations.",
            person: "All Team Members"
        },
        {
            icon: "fa-solid fa-laptop-code",
            title: "Building",
            description: "Developing TeamSphere and improving our personal portfolio pages.",
            person: "Team Project"
        },
        {
            icon: "fa-solid fa-book-open",
            title: "Exploring",
            description: "Discovering new tools, technologies and development techniques.",
            person: "All Team Members"
        },
        {
            icon: "fa-solid fa-lightbulb",
            title: "Planning",
            description: "Collecting ideas for future projects and practical applications.",
            person: "Team Collaboration"
        }
    ];

    grid.innerHTML = activities.map(item => `
        <div class="activity-card reveal">
            <div class="activity-icon">
                <i class="${item.icon}"></i>
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="activity-person">${item.person}</div>
        </div>
    `).join("");
}

renderActivity();

// ========================================
// 7. TEAM SKILL COMPARISON
// ========================================

function renderComparison() {
    const skill = document.getElementById("comparisonSkill").value;
    const container = document.getElementById("comparisonResults");

    container.innerHTML = members.map(member => {
        const hasSkill = member.skills.includes(skill);

        return `
            <div class="comparison-row">
                <span class="comparison-name">${member.name}</span>
                <div class="bar-track">
                    <div class="bar-fill"
                         style="width:${hasSkill ? 100 : 0}%">
                    </div>
                </div>
                <span class="comparison-value">
                    ${hasSkill ? "Listed" : "Not added"}
                </span>
            </div>`;
    }).join("");
}

document.getElementById("comparisonSkill")
    .addEventListener("change", renderComparison);

renderComparison();

// ========================================
// 8. TYPING ANIMATION
// ========================================

const typingWords = [
    "Creative Thinkers",
    "Future Developers",
    "Problem Solvers",
    "Technology Enthusiasts",
    "Curious Learners"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typingText");

function typeEffect() {
    const currentWord = typingWords[wordIndex];

    if (!deleting) {
        typingElement.textContent =
            currentWord.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1300);
            return;
        }
    } else {
        typingElement.textContent =
            currentWord.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % typingWords.length;
        }
    }

    setTimeout(typeEffect, deleting ? 45 : 85);
}

typeEffect();

// ========================================
// 9. DARK / LIGHT MODE
// ========================================

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;

    themeToggle.innerHTML = theme === "dark"
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
}

const savedTheme = localStorage.getItem("teamsphere-theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const newTheme =
        document.documentElement.dataset.theme === "dark"
            ? "light"
            : "dark";

    applyTheme(newTheme);
    localStorage.setItem("teamsphere-theme", newTheme);
});

// ========================================
// 10. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    menuToggle.innerHTML = navMenu.classList.contains("active")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

// ========================================
// 11. NAVBAR SCROLL EFFECT
// ========================================

const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    backToTop.classList.toggle("visible", window.scrollY > 450);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ========================================
// 12. ACTIVE NAVIGATION
// ========================================

const pageSections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, { rootMargin: "-30% 0px -60% 0px" });

pageSections.forEach(section => sectionObserver.observe(section));

// ========================================
// 13. SCROLL REVEAL
// ========================================

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

function observeRevealElements() {
    document.querySelectorAll(".reveal:not(.visible)")
        .forEach(element => revealObserver.observe(element));
}

observeRevealElements();

// Observe elements added dynamically by rendering.
const contentObserver = new MutationObserver(() => {
    observeRevealElements();
});

contentObserver.observe(document.body, {
    childList: true,
    subtree: true
});

// ========================================
// 14. CUSTOM CURSOR
// ========================================

const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

if (window.matchMedia("(pointer:fine)").matches) {
    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    document.addEventListener("mousemove", event => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        cursorDot.style.left = mouseX + "px";
        cursorDot.style.top = mouseY + "px";
    });

    function animateCursor() {
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        cursorOutline.style.left = outlineX + "px";
        cursorOutline.style.top = outlineY + "px";

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    document.querySelectorAll("a,button").forEach(element => {
        element.addEventListener("mouseenter", () => {
            cursorOutline.style.width = "48px";
            cursorOutline.style.height = "48px";
        });

        element.addEventListener("mouseleave", () => {
            cursorOutline.style.width = "32px";
            cursorOutline.style.height = "32px";
        });
    });
}

// ========================================
// 15. GLOBE MOUSE INTERACTION
// ========================================

const globeContainer = document.getElementById("globeContainer");

if (window.matchMedia("(pointer:fine)").matches) {
    globeContainer.addEventListener("mousemove", event => {
        const rect = globeContainer.getBoundingClientRect();

        const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (event.clientY - rect.top - rect.height / 2) / rect.height;

        globeContainer.style.transform =
            `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });

    globeContainer.addEventListener("mouseleave", () => {
        globeContainer.style.transform = "rotateY(0) rotateX(0)";
    });
}

// ========================================
// 16. CONTACT FORM
// ========================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (!name || !email || !subject || !message) {
        formMessage.textContent = "Please complete all fields.";
        return;
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!validEmail) {
        formMessage.textContent = "Please enter a valid email address.";
        return;
    }

    // Replace with your actual team email.
    const teamEmail = "YOUR_TEAM_EMAIL@example.com";

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    formMessage.textContent = "Opening your email application...";

    window.location.href =
        `mailto:${teamEmail}?subject=${mailSubject}&body=${mailBody}`;
});

// ========================================
// 17. YEAR
// ========================================

const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.textContent =
        `© ${new Date().getFullYear()} TeamSphere. All rights reserved.`;
}
