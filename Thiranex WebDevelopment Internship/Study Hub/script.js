// CLIENT-SIDE ROUTING

function showPage(pageName) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");

    window.scrollTo(0, 0);
}


// START COURSE

function startCourse(courseName) {

    let count = Number(
        localStorage.getItem("courseCount")
    ) || 0;

    count++;

    localStorage.setItem("courseCount", count);

    updateDashboard();

    alert(
        "You started the " +
        courseName +
        " course! 🎉"
    );
}


// UPDATE DASHBOARD

function updateDashboard() {

    let count = Number(
        localStorage.getItem("courseCount")
    ) || 0;

    document.getElementById("courseCount").textContent = count;

    let progress = Math.min(count * 25, 100);

    document.getElementById("progressBar").style.width =
        progress + "%";

    document.getElementById("progressText").textContent =
        progress + "% learning progress completed";
}


// SEARCH COURSES

function searchCourses() {

    let search =
        document
        .getElementById("searchBox")
        .value
        .toLowerCase();

    let courses =
        document.querySelectorAll(".course-card");

    courses.forEach(function(course) {

        let text =
            course.textContent.toLowerCase();

        if (text.includes(search)) {
            course.style.display = "block";
        } else {
            course.style.display = "none";
        }
    });
}


// READ NOTES

function readNote(subject) {

    alert(
        "Opening " +
        subject +
        " notes 📖"
    );
}


// DARK MODE

function toggleDarkMode() {

    document.body.classList.toggle("dark");

    let darkMode =
        document.body.classList.contains("dark");

    localStorage.setItem(
        "darkMode",
        darkMode
    );
}


// LOAD SAVED SETTINGS

window.onload = function() {

    let darkMode =
        localStorage.getItem("darkMode");

    if (darkMode === "true") {
        document.body.classList.add("dark");
    }

    updateDashboard();
};