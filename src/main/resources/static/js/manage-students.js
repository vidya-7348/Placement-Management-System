
document.addEventListener("DOMContentLoaded", async function () {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    const tableBody = document.getElementById("studentTableBody");

    if (!token) {
        alert("Please login first.");
        window.location.href = "index.html";
        return;
    }

    if (role !== "ADMIN") {
        alert("Access denied. Admin login required.");
        window.location.href = "student-dashboard.html";
        return;
    }

    const headers = {
        "Authorization": "Bearer " + token
    };

    // Load all students
    async function loadStudents() {

        try {

            const response = await fetch("/students/all", {
                method: "GET",
                headers: headers
            });

            if (response.status === 401) {
                alert("Session expired. Please login again.");

                localStorage.removeItem("token");
                localStorage.removeItem("role");

                window.location.href = "index.html";
                return;
            }

            if (response.status === 403) {
                throw new Error("You are not authorized to view students.");
            }

            if (!response.ok) {
                throw new Error("Unable to load students.");
            }

            const students = await response.json();

            displayStudents(students);

        } catch (error) {

            console.error(error);

            tableBody.innerHTML = "";

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 7;
            cell.textContent = error.message;

            row.appendChild(cell);
            tableBody.appendChild(row);

        }
    }

    // Display students
    function displayStudents(students) {

        tableBody.innerHTML = "";

        if (students.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 7;
            cell.textContent = "No students found.";

            row.appendChild(cell);
            tableBody.appendChild(row);

            return;
        }

        students.forEach(function (student) {

            const row = document.createElement("tr");

            const name = document.createElement("td");
            name.textContent = student.user.name;

            const email = document.createElement("td");
            email.textContent = student.user.email;

            const rollNumber = document.createElement("td");
            rollNumber.textContent = student.rollNumber;

            const department = document.createElement("td");
            department.textContent = student.department;

            const graduationYear = document.createElement("td");
            graduationYear.textContent = student.graduationYear;

            const cgpa = document.createElement("td");
            cgpa.textContent = student.cgpa;

            const action = document.createElement("td");

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";

            deleteButton.addEventListener("click", function () {
                deleteStudent(student.studentId);
            });

            action.appendChild(deleteButton);

            row.appendChild(name);
            row.appendChild(email);
            row.appendChild(rollNumber);
            row.appendChild(department);
            row.appendChild(graduationYear);
            row.appendChild(cgpa);
            row.appendChild(action);

            tableBody.appendChild(row);

        });
    }

    // Delete student
    async function deleteStudent(studentId) {

        const confirmDelete = confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            const response = await fetch("/students/delete/" + studentId, {
                method: "DELETE",
                headers: headers
            });

            if (response.status === 401) {
                alert("Session expired. Please login again.");

                localStorage.removeItem("token");
                localStorage.removeItem("role");

                window.location.href = "index.html";
                return;
            }

            if (!response.ok) {
                const message = await response.text();

                alert(message || "Unable to delete student.");
                return;
            }

            alert("Student deleted successfully!");

            loadStudents();

        } catch (error) {

            console.error(error);
            alert("Unable to connect to the server.");

        }
    }

    loadStudents();

});
