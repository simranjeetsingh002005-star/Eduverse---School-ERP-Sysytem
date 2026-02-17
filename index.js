const content = document.getElementById("mainContent");

function loadHome() {
    content.innerHTML = `
        <h2>Notices</h2>
        <p>No new notices available.</p>
    `;
}

function loadTimetable() {
    content.innerHTML = `
        <h2>Class Timetable</h2>
        <table border="1" width="100%" cellpadding="8">
            <tr>
                <th>Day</th><th>1</th><th>2</th><th>3</th><th>4</th>
            </tr>
            <tr>
                <td>Monday</td><td>Math</td><td>Eng</td><td>Sci</td><td>CS</td>
            </tr>
            <tr>
                <td>Tuesday</td><td>Eng</td><td>Math</td><td>Sci</td><td>PT</td>
            </tr>
        </table>
    `;
}

function loadAttendance() {
    content.innerHTML = `
        <h2>Attendance</h2>
        <table border="1" width="100%" cellpadding="8">
            <tr>
                <th>Month</th><th>Present</th><th>Total</th><th>%</th>
            </tr>
            <tr>
                <td>January</td><td>20</td><td>22</td><td>91%</td>
            </tr>
        </table>
    `;
}

function loadResults() {
    content.innerHTML = `
        <h2>Results</h2>
        <table border="1" width="100%" cellpadding="8">
            <tr>
                <th>Subject</th><th>Marks</th><th>Grade</th>
            </tr>
            <tr>
                <td>Math</td><td>85</td><td>A</td>
            </tr>
            <tr>
                <td>Science</td><td>78</td><td>B+</td>
            </tr>
        </table>
    `;
}

function loadProfile() {

    // REMOVE active highlight from navbar
    document.querySelectorAll('.navbar li').forEach(li => {
        li.classList.remove('active');
    });

    // LOAD PROFILE CONTENT
    document.getElementById("mainContent").innerHTML = `
        <h2>Profile Details</h2>

        <table border="1" cellpadding="10" cellspacing="0" width="100%">
            <tr>
                <th align="left">Role</th>
                <td>Teacher</td>
            </tr>
            <tr>
                <th align="left">Name</th>
                <td>Simranjeet Singh</td>
            </tr>
            <tr>
                <th align="left">ID</th>
                <td>7278</td>
            </tr>
            <tr>
                <th align="left">Standard</th>
                <td>10th</td>
            </tr>
            <tr>
                <th align="left">Section</th>
                <td>A</td>
            </tr>
            <tr>
                <th align="left">Subject</th>
                <td>Mathematics</td>
            </tr>
        </table>
    `;
}

function logout() {
    const confirmLogout = confirm("Do you really want to logout?");
    if (confirmLogout) {
        localStorage.removeItem("selectedClass");
        selectedClass = null;
        window.location.href = "login.html";
    }
}

function setActive(element) {
    const items = document.querySelectorAll(".navbar li");
    items.forEach(item => item.classList.remove("active"));
    element.classList.add("active");
}
window.onload = () => {
    loadHome();
    document.querySelector(".navbar li").classList.add("active");
};
