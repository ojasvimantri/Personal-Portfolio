const terminalForm = document.getElementById("terminalForm");
const commandInput = document.getElementById("commandInput");
const terminalOutput = document.getElementById("terminalOutput");
const clearButton = document.getElementById("clearButton");

let commandHistory = [];
let historyIndex = 0;

// Team data
const team = [
    "Ojasvi Mantri",
    "Riya Sharma",
    "Niharika Soni",
    "Rashi Jain"
];

// Command directory
const commands = {
    help: {
        description: "Display all available commands",
        execute: () => `
Available Commands:

help        - Show all commands
about       - About TeamSphere
team        - Display team members
projects    - Open Project Explorer
skills      - Explore technical skills
github      - Open GitHub Dashboard
certificates- View achievements
resume      - Open Resume Center
compare     - Compare developers
contact     - Contact information
date        - Current date and time
clear       - Clear terminal
whoami      - Current visitor
banner      - Display welcome banner
`
    },

    about: {
        description: "About TeamSphere",
        execute: () => `
TeamSphere is a collaborative developer portfolio platform.

Built by a team of four B.Tech Computer Science students.
Technology: HTML, CSS and JavaScript.
Purpose: Showcase skills, projects and developer journeys.
`
    },

    team: {
        description: "Meet the developers",
        execute: () => `
TEAM DIRECTORY
--------------------------
01. Ojasvi Mantri
02. Riya Sharma
03. Niharika Soni
04. Rashi Jain

Four developers. One shared vision.
`
    },

    projects: {
        description: "Open Project Explorer",
        execute: () => ({
            message: "Opening Project Explorer...",
            link: "project-explorer.html"
        })
    },

    skills: {
        description: "Explore team skills",
        execute: () => `
TECHNOLOGY STACK

C | C++ | HTML | CSS | JavaScript

Explore individual developer skills
in the Skill Analytics section.
`,
    },

    github: {
        description: "Open GitHub Dashboard",
        execute: () => ({
            message: "Opening GitHub Dashboard...",
            link: "github-dashboard.html"
        })
    },

    certificates: {
        description: "View certificates",
        execute: () => ({
            message: "Opening Certificates Gallery...",
            link: "certificates.html"
        })
    },

    resume: {
        description: "Open Resume Center",
        execute: () => ({
            message: "Opening Resume Center...",
            link: "resume-center.html"
        })
    },

    compare: {
        description: "Compare developers",
        execute: () => ({
            message: "Opening Developer Comparison...",
            link: "compare-developers.html"
        })
    },

    contact: {
        description: "Contact information",
        execute: () => `
For collaboration and professional enquiries,
visit the individual developer profiles
from the TeamSphere Dashboard.
`
    },

    date: {
        description: "Show current date and time",
        execute: () => new Date().toLocaleString()
    },

    whoami: {
        description: "Show current visitor",
        execute: () => `
User: Visitor
Platform: TeamSphere
Access: Public
Environment: Browser
`
    },

    banner: {
        description: "Display welcome message",
        execute: () => `
================================
      WELCOME TO TEAMSPHERE
================================
     Explore. Learn. Create.
================================
`
    }
};

// Add output to terminal
function printOutput(command, result, type = "") {

    const line = document.createElement("div");
    line.className = "terminal-line";

    const commandText = document.createElement("div");
    commandText.className = "command-echo";
    commandText.textContent = "visitor@teamsphere ~ $ " + command;

    const output = document.createElement("div");
    output.className = "output-text " + type;

    line.appendChild(commandText);
    line.appendChild(output);

    if (typeof result === "object" && result !== null) {

        output.textContent = result.message;

        if (result.link) {
            const link = document.createElement("a");
            link.href = result.link;
            link.textContent = "Open page →";
            link.className = "output-link";
            output.appendChild(document.createElement("br"));
            output.appendChild(link);
        }

    } else {
        output.textContent = result;
    }

    terminalOutput.appendChild(line);

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

// Execute command
function executeCommand(rawCommand) {

    const input = rawCommand.trim();

    if (!input) return;

    const parts = input.toLowerCase().split(/\s+/);
    const command = parts[0];

    if (command === "clear") {
        terminalOutput.innerHTML = "";
        return;
    }

    if (command === "date") {
        printOutput(input, new Date().toLocaleString());
        return;
    }

    if (commands[command]) {
        const result = commands[command].execute();
        printOutput(input, result);
    } else {
        printOutput(
            input,
            `Command not found: ${command}\nType 'help' to see available commands.`,
            "output-error"
        );
    }
}

// Form submission
terminalForm.addEventListener("submit", event => {

    event.preventDefault();

    const command = commandInput.value.trim();

    if (!command) return;

    commandHistory.push(command);
    historyIndex = commandHistory.length;

    executeCommand(command);

    commandInput.value = "";
});

// Keyboard history
commandInput.addEventListener("keydown", event => {

    if (event.key === "ArrowUp") {
        event.preventDefault();

        if (historyIndex > 0) {
            historyIndex--;
            commandInput.value = commandHistory[historyIndex];
        }
    }

    if (event.key === "ArrowDown") {
        event.preventDefault();

        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            commandInput.value = commandHistory[historyIndex];
        } else {
            historyIndex = commandHistory.length;
            commandInput.value = "";
        }
    }
});

// Clear button
clearButton.addEventListener("click", () => {
    terminalOutput.innerHTML = "";
    commandInput.focus();
});

// Clickable commands
document.querySelectorAll(".command-card").forEach(card => {

    card.addEventListener("click", () => {

        const command = card.dataset.command;

        executeCommand(command);

        commandInput.focus();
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

    const darkMode = document.body.classList.contains("dark");

    themeToggle.textContent = darkMode ? "☀" : "☾";

    localStorage.setItem(
        "teamsphere-theme",
        darkMode ? "dark" : "light"
    );

});
