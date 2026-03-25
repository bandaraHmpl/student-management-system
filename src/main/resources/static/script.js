const apiUrl = "http://localhost:8080/students";

const studentForm = document.getElementById("studentForm");
const studentId = document.getElementById("studentId");
const studentNumberInput = document.getElementById("studentNumber");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const tableBody = document.getElementById("studentTableBody");

// FORMAT student number
function formatStudentNumber(rawValue) {
    let value = rawValue.trim().toUpperCase();

    value = value.replaceAll("/", "");

    if (value.startsWith("SC")) {
        value = value.substring(2);
    }

    if (value.startsWith("2023")) {
        value = value.substring(4);
    }

    value = value.replace(/\D/g, "");

    return `SC/2023/${value}`;
}

// show simple format in input while editing
function displayStudentNumberForInput(studentNumber) {
    return studentNumber.replace("SC/2023/", "SC");
}

// LOAD STUDENTS
async function loadStudents() {
    try {
        const response = await fetch(apiUrl);
        const students = await response.json();

        tableBody.innerHTML = "";

        students.forEach(student => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${student.studentNumber}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>
                    <button class="edit-btn" onclick="editStudent(${student.id}, '${student.studentNumber}', '${student.name}', '${student.email}', '${student.course}')">
                        Edit
                    </button>
                    <button class="delete-btn" onclick="deleteStudent(${student.id})">
                        Delete
                    </button>
                </td>
            `;

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.log("Load error:", error);
    }
}

// ADD / UPDATE
studentForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const id = studentId.value;

    const studentData = {
        studentNumber: formatStudentNumber(studentNumberInput.value),
        name: nameInput.value,
        email: emailInput.value,
        course: courseInput.value
    };

    console.log("Sending:", studentData);

    let response;

    try {
        if (id === "") {
            response = await fetch(apiUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(studentData)
            });
        } else {
            response = await fetch(`${apiUrl}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(studentData)
            });
        }

        console.log("Status:", response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.log("Error:", errorText);
            alert("❌ Save failed");
            return;
        }

        alert("✅ Saved successfully");

        resetForm();
        loadStudents();

    } catch (error) {
        console.log("Fetch error:", error);
        alert("❌ Connection error");
    }
});

// EDIT
function editStudent(id, studentNumber, name, email, course) {
    studentId.value = id;
    studentNumberInput.value = displayStudentNumberForInput(studentNumber);
    nameInput.value = name;
    emailInput.value = email;
    courseInput.value = course;
}

// DELETE
async function deleteStudent(id) {
    if (!confirm("Delete this student?")) return;

    await fetch(`${apiUrl}/${id}`, {
        method: "DELETE"
    });

    loadStudents();
}

// RESET
function resetForm() {
    studentId.value = "";
    studentNumberInput.value = "";
    nameInput.value = "";
    emailInput.value = "";
    courseInput.value = "";
}

// SEARCH
function searchStudents() {
    const value = document.getElementById("searchInput").value.toLowerCase();
    const rows = document.querySelectorAll("#studentTableBody tr");

    rows.forEach(row => {
        const studentNo = row.children[0].textContent.toLowerCase();

        if (studentNo.includes(value)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

// FIRST LOAD
loadStudents();