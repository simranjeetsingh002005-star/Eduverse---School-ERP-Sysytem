function setActive(element) {
    document.querySelectorAll('.navbar li').forEach(li => {
        li.classList.remove('active');
    });
    element.classList.add('active');
}

/* DASHBOARD */
function loadDashboard() {
    document.getElementById("mainContent").innerHTML = `
        <h2>System Overview</h2>
        <div class="card-container">
            <div class="card">Total Students<br><br>850</div>
            <div class="card">Total Teachers<br><br>45</div>
            <div class="card">Total Classes<br><br>18</div>
            <div class="card">Pending Approvals<br><br>6</div>
        </div>
    `;
}

/* STUDENTS MANAGEMENT */
function loadStudents() {
    document.getElementById("mainContent").innerHTML = `
        <h2>Manage Students</h2>
        <button class="action-btn">+ Add Student</button>
        <table>
            <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Class</th>
                <th>Action</th>
            </tr>
            <tr>
                <td>101</td>
                <td>Aman Sharma</td>
                <td>10-A</td>
                <td><button class="action-btn">Edit</button></td>
            </tr>
            <tr>
                <td>102</td>
                <td>Priya Verma</td>
                <td>10-B</td>
                <td><button class="action-btn">Edit</button></td>
            </tr>
        </table>
    `;
}

/* TEACHERS */
function loadTeachers() {
    document.getElementById("mainContent").innerHTML = `
        <h2>Manage Teachers</h2>
        <button class="action-btn">+ Add Teacher</button>
        <table>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Subject</th>
                <th>Action</th>
            </tr>
            <tr>
                <td>T01</td>
                <td>Taruna Sharma</td>
                <td>Mathematics</td>
                <td><button class="action-btn">Edit</button></td>
            </tr>
        </table>
    `;
}

/* CLASSES */
function loadClasses() {
    document.getElementById("mainContent").innerHTML = `
        <h2>Class Management</h2>
        <div class="card-container">
            <div class="card">10 - A</div>
            <div class="card">10 - B</div>
            <div class="card">9 - A</div>
            <div class="card">9 - B</div>
        </div>
    `;
}

/* REPORTS */
function loadReports() {
    document.getElementById("mainContent").innerHTML = `
        <h2>Reports & Analytics</h2>
        <ul>
            <li>Attendance Report</li>
            <li>Marks Report</li>
            <li>Class Performance</li>
            <li>Fee Collection</li>
        </ul>
    `;
}

/* LOGOUT */
function logout() {
    if(confirm("Are you sure you want to logout?")) {
        window.location.href = "login.html";
    }
}

/* DEFAULT LOAD */
window.onload = () => {
    loadDashboard();
    document.querySelector(".navbar li").classList.add("active");
};
