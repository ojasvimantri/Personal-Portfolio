// LIVE RESUME PREVIEW
function updateResume() {
    document.getElementById("pName").textContent =
        document.getElementById("name").value || "Your Name";

    document.getElementById("pEmail").textContent =
        document.getElementById("email").value || "Email address";

    document.getElementById("pPhone").textContent =
        document.getElementById("phone").value || "Phone number";

    document.getElementById("pObjective").textContent =
        document.getElementById("objective").value || "Not added";

    document.getElementById("pEducation").textContent =
        document.getElementById("education").value || "Not added";

    document.getElementById("pSkills").textContent =
        document.getElementById("skills").value || "Not added";

    document.getElementById("pProjects").textContent =
        document.getElementById("projects").value || "Not added";
}

// DOWNLOAD RESUME AS PDF
function downloadResume() {
    updateResume();
    window.print();
}

// ADD CAREER GOALS
function addGoal() {
    const input = document.getElementById("goalInput");
    const goal = input.value.trim();

    if (goal === "") {
        alert("Please enter a career goal!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = goal;

    document.getElementById("goalList").appendChild(li);
    input.value = "";
}

// CHOOSE MODULE
document.getElementById("moduleSelect")
.addEventListener("change", function() {

    const selectedModule = this.value;

    if (selectedModule) {
        document.getElementById(selectedModule)
        .scrollIntoView({ behavior: "smooth" });
    }
});

// CONTACT FORM VALIDATION
document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
        alert("Please fill all fields!");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address!");
        return;
    }

    document.getElementById("formStatus").textContent =
        "Thank you! Your message is ready.";

    // Open the user's email application
    const mailtoLink =
        "mailto:yourmail@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\nMessage: " + message
        );

    window.location.href = mailtoLink;

    this.reset();
});
