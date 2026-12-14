
document.addEventListener("DOMContentLoaded", function () {

    const profileForm = document.getElementById("studentProfileForm");

    profileForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first.");
            window.location.href = "index.html";
            return;
        }

        const rollNumber = document.getElementById("rollNumber").value.trim();
        const department = document.getElementById("department").value.trim();
        const graduationYear = Number(
            document.getElementById("graduationYear").value
        );
        const cgpa = Number(document.getElementById("cgpa").value);
        const phone = document.getElementById("phone").value.trim();

        try {

            const response = await fetch("/students/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify({
                    user: {},
                    rollNumber: rollNumber,
                    department: department,
                    graduationYear: graduationYear,
                    cgpa: cgpa,
                    phone: phone
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Unable to create student profile.");
                return;
            }

            alert("Student profile created successfully!");

            window.location.href = "student-dashboard.html";

        } catch (error) {

            alert("Unable to connect to the server.");
            console.error(error);

        }

    });

});
