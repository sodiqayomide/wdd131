// Display the current year in the footer
const currentYear = document.querySelector("#currentyear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Store the website visitor's selected subject
const subject = document.querySelector("#subject");

if (subject) {
    subject.addEventListener("change", function () {
        localStorage.setItem("selectedSubject", subject.value);
    });
}

// Handle tutorial registration form
const registrationForm = document.querySelector("#registrationForm");

if (registrationForm) {
    registrationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const studentName = document.querySelector("#studentName").value.trim();
        const email = document.querySelector("#email").value.trim();
        const selectedSubject = document.querySelector("#subject").value;
        const examination = document.querySelector("#examination").value;

        if (studentName === "" || email === "" ||
            selectedSubject === "" || examination === "") {
            document.querySelector("#formMessage").textContent =
                "Please complete all fields.";
            return;
        }

        const registration = {
            studentName,
            email,
            subject: selectedSubject,
            examination
        };

        let registrations = JSON.parse(
            localStorage.getItem("registrations") || "[]"
        );

        registrations.push(registration);

        localStorage.setItem(
            "registrations",
            JSON.stringify(registrations)
        );

        document.querySelector("#formMessage").textContent =
            `Thank you, ${studentName}! Your registration details have been saved.`;

        registrationForm.reset();
    });
}