// =====================================
// DARK / LIGHT THEME
// =====================================

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");

    if (themeToggle) {
        themeToggle.textContent = "☀️";
    }
} else {
    document.documentElement.removeAttribute("data-theme");

    if (themeToggle) {
        themeToggle.textContent = "🌙";
    }
}


// Theme button
if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        const darkMode =
            document.documentElement.getAttribute("data-theme") === "dark";

        if (darkMode) {

            // Switch to light mode
            document.documentElement.removeAttribute("data-theme");

            localStorage.setItem("theme", "light");

            themeToggle.textContent = "🌙";

        } else {

            // Switch to dark mode
            document.documentElement.setAttribute("data-theme", "dark");

            localStorage.setItem("theme", "dark");

            themeToggle.textContent = "☀️";
        }

    });

}