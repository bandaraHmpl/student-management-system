const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTableBody");

async function loadStudents() {
    const response = await fetch("/students");
    const students = await response.json();

    tableBody.innerHTML = "";

    students.forEach(student => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>${student.age}</td>
        `;
        tableBody.appendChild(row);
    });
}

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value,
        age: parseInt(document.getElementById("age").value)
    };

    await fetch("/students", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    form.reset();

    // 🔥 IMPORTANT LINE
    loadStudents();
});

// 🔥 PAGE LOAD ekedi call wenna ona
loadStudents();