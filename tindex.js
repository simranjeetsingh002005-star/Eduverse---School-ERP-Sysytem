let selectedClass = null;

/* ============================
   RENDER FUNCTION
============================ */

function renderPage(pageName, content, push = true) {

    document.getElementById("mainContent").innerHTML = content;

    if (push) {
        history.pushState({ page: pageName }, "", "#" + pageName);
    }
}

/* ============================
   HANDLE BACK BUTTON
============================ */

window.onpopstate = function (event) {
    if (event.state && event.state.page) {
        loadPageFromState(event.state.page);
    }
};

function loadPageFromState(page) {
    switch (page) {
        case "home": loadHome(false); break;
        case "attendance": loadMarkAttendance(false); break;
        case "marks": loadMarkMarks(false); break;
        case "diary": loadDiary(false); break;
        case "subjects": loadSubjects(false); break;
        case "timetable": loadTimetable(false); break;
        case "classes": loadClasses(false); break;
        case "profile": loadProfile(false); break;
        default: loadHome(false);
    }
}

/* ============================
   NAVBAR ACTIVE
============================ */

function setActive(element) {
    document.querySelectorAll('.navbar li').forEach(li => {
        li.classList.remove('active');
    });
    element.classList.add('active');
}

/* ============================
   HOME
============================ */

function loadHome(push = true) {
    renderPage("home", `<h2>Hello Teacher</h2>`, push);
}

/* ============================
   TIMETABLE
============================ */

function loadTimetable(push = true) {
    renderPage("timetable", `<h2>Timetable</h2>`, push);
}

/* ============================
   PROFILE
============================ */

function loadProfile(push = true) {

    document.querySelectorAll('.navbar li').forEach(li => {
        li.classList.remove('active');
    });

    renderPage("profile", `
        <h2>Teacher Profile</h2>

        <table style="width:100%; border-collapse:collapse; max-width:700px;">
            <tr>
                <td style="padding:8px 0; font-weight:bold; width:250px;">Mentor's Name</td>
                <td style="padding:8px 10px;">:</td>
                <td>TARUNA SHARMA (CET1000308)</td>
            </tr>
            <tr>
                <td style="padding:8px 0; font-weight:bold;">Current Grade/Class</td>
                <td style="padding:8px 10px;">:</td>
                <td>2023-BCA-CA-6 SEM-6 SEM</td>
            </tr>
            <tr>
                <td style="padding:8px 0; font-weight:bold;">Full Name</td>
                <td style="padding:8px 10px;">:</td>
                <td>SIMRANJEET SINGH</td>
            </tr>
            <tr>
                <td style="padding:8px 0; font-weight:bold;">Roll Number</td>
                <td style="padding:8px 10px;">:</td>
                <td>2310997278</td>
            </tr>
            <tr>
                <td style="padding:8px 0; font-weight:bold;">Date Of Birth</td>
                <td style="padding:8px 10px;">:</td>
                <td>24-02-2005</td>
            </tr>
        </table>
    `, push);
}

/* ============================
   CLASSES
============================ */

function loadClasses(push = true) {

    selectedClass = localStorage.getItem("selectedClass");

    let classHeading = selectedClass
        ? `<h2>Working on Class: ${selectedClass}</h2>`
        : `<h2>Please Select a Class</h2>`;

    renderPage("classes", `
        ${classHeading}

        <div class="section">
            <label><strong>Select Class:</strong></label>
            <select id="classSelect">
                <option value="">-- Select Class --</option>
                <option value="10-A">10 - A</option>
                <option value="10-B">10 - B</option>
                <option value="9-A">9 - A</option>
                <option value="9-B">9 - B</option>
                <option value="8-A">8 - A</option>
                <option value="8-B">8 - B</option>
            </select>

            <button onclick="setClass()" style="margin-left:20px;">
                Confirm
            </button>

            <p id="classError" style="color:red; margin-top:8px;"></p>
        </div>

        <div class="card-container">
            <div class="card" onclick="loadMarkAttendance()">📋 Mark Attendance</div>
            <div class="card" onclick="loadMarkMarks()">📝 Mark Marks</div>
            <div class="card" onclick="loadDiary()">📓 Diary</div>
            <div class="card" onclick="loadSubjects()">📚 Subjects</div>
        </div>
    `, push);

    if (selectedClass) {
        document.getElementById("classSelect").value = selectedClass;
    }
}

function setClass() {
    const dropdown = document.getElementById("classSelect");
    const errorBox = document.getElementById("classError");
    const value = dropdown.value;

    errorBox.textContent = "";

    if (!value) {
        errorBox.textContent = "Please select a class before confirming.";
        return;
    }

    selectedClass = value;
    localStorage.setItem("selectedClass", selectedClass);
    loadClasses();
}

/* ============================
   CLASS FEATURES
============================ */
function loadMarkAttendance(push = true) {

    if (!selectedClass) {
        alert("Please select and confirm a class first.");
        return;
    }

    const classStudents = {
        "10-A": [
            { roll: 101, name: "Rahul Sharma" },
            { roll: 102, name: "Priya Singh" },
            { roll: 103, name: "Aman Verma" },
            { roll: 104, name: "Sneha Kapoor" }
        ],
        "10-B": [
            { roll: 201, name: "Karan Malhotra" },
            { roll: 202, name: "Riya Jain" },
            { roll: 203, name: "Mohit Arora" }
        ],
        "9-A": [
            { roll: 301, name: "Arjun Mehta" },
            { roll: 302, name: "Neha Gupta" }
        ]
    };

    const students = classStudents[selectedClass] || [];

    let rows = "";

    students.forEach((student, index) => {
        rows += `
            <tr>
                <td class="col-sno">${index + 1}</td>
                <td class="col-roll">${student.roll}</td>
                <td class="col-name">${student.name}</td>
                <td class="col-status">
                    <select onchange="updateTotals()" class="attendanceSelect">
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Leave">On Leave</option>
                    </select>
                </td>
            </tr>
        `;
    });

    renderPage("attendance", `
        <div class="attendance-container">

            <h2 class="attendance-header">
                Attendance Register - ${selectedClass}
            </h2>

            <div class="attendance-date">
                <label><strong>Select Date:</strong></label><br>
                <input type="date" id="attendanceDate">
                <p id="dateError" class="date-error"></p>
            </div>


            <div class="summary-boxes">
                <div class="summary-card present-box">
                    Present: <span id="presentCount">${students.length}</span>
                </div>
                <div class="summary-card absent-box">
                    Absent: <span id="absentCount">0</span>
                </div>
                <div class="summary-card leave-box">
                    On Leave: <span id="leaveCount">0</span>
                </div>
                <div class="summary-card total-box">
                    Total: ${students.length}
                </div>
            </div>

            <div class="attendance-actions">
                <button onclick="markAllPresent()" class="btn-present">
                    Mark All Present
                </button>

                <button onclick="markAllAbsent()" class="btn-absent">
                    Mark All Absent
                </button>
            </div>

            <table class="attendance-table">
                <thead>
                    <tr>
                        <th class="col-sno">S.No</th>
                        <th class="col-roll">Roll No</th>
                        <th class="col-name">Student Name</th>
                        <th class="col-status">Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows}
                </tbody>
            </table>

            <br><br>

            <button onclick="submitAttendance()" class="btn-submit">
                Submit Attendance
            </button>

        </div>
    `, push);

    updateTotals();
}
function updateTotals() {

    const selects = document.querySelectorAll(".attendanceSelect");

    let present = 0;
    let absent = 0;
    let leave = 0;

    selects.forEach(select => {
        if (select.value === "Present") present++;
        if (select.value === "Absent") absent++;
        if (select.value === "Leave") leave++;
    });

    document.getElementById("presentCount").textContent = present;
    document.getElementById("absentCount").textContent = absent;
    document.getElementById("leaveCount").textContent = leave;
}


function markAllPresent() {
    document.querySelectorAll(".attendanceSelect").forEach(select => {
        select.value = "Present";
    });
    updateTotals();
}


function markAllAbsent() {
    document.querySelectorAll(".attendanceSelect").forEach(select => {
        select.value = "Absent";
    });
    updateTotals();
}


function submitAttendance() {

    const dateInput = document.getElementById("attendanceDate");
    const date = dateInput.value;
    const errorBox = document.getElementById("dateError");

    // Reset previous error
    errorBox.textContent = "";
    dateInput.classList.remove("input-error");

    if (!date) {
        errorBox.textContent = "Please select attendance date before submitting.";
        dateInput.classList.add("input-error");
        return;
    }

    const confirmSubmit = confirm("Are you sure you want to submit attendance?");

    if (!confirmSubmit) return;

    alert("Attendance submitted successfully for " + date + " ✅");
}



function loadMarkMarks(push = true) {
    if (!selectedClass) {
        alert("Please select and confirm a class first.");
        return;
    }

    renderPage("marks", `
        <h2>Mark Marks - ${selectedClass}</h2>
        <p>Marks entry for selected class</p>
    `, push);
}

function loadDiary(push = true) {
    if (!selectedClass) {
        alert("Please select and confirm a class first.");
        return;
    }

    renderPage("diary", `
        <h2>Class Diary - ${selectedClass}</h2>
        <textarea rows="5" style="width:100%;" placeholder="Write diary notes..."></textarea>
        <br><br>
        <button>Save Diary</button>
    `, push);
}

function loadSubjects(push = true) {
    if (!selectedClass) {
        alert("Please select and confirm a class first.");
        return;
    }

    renderPage("subjects", `
        <h2>Subjects - ${selectedClass}</h2>
        <ul class="list">
            <li>Mathematics</li>
            <li>Science</li>
            <li>English</li>
        </ul>
    `, push);
}

/* ============================
   LOGOUT
============================ */

function logout() {
    const confirmLogout = confirm("Do you really want to logout?");
    if (confirmLogout) {
        localStorage.removeItem("selectedClass");
        selectedClass = null;
        window.location.href = "login.html";
    }
}

/* ============================
   INITIAL LOAD (CRITICAL FIX)
============================ */

window.onload = () => {

    const hash = window.location.hash.replace("#", "");

    if (hash) {
        loadPageFromState(hash);
        history.replaceState({ page: hash }, "", "#" + hash);
    } else {
        loadHome();
        history.replaceState({ page: "home" }, "", "#home");
    }

    document.querySelector(".navbar li").classList.add("active");
};
