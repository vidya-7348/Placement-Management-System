
document.addEventListener("DOMContentLoaded", async function () {

    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first.");
        window.location.href = "index.html";
        return;
    }

    try {

        const response = await fetch("/students/my-profile", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (response.status === 401 || response.status === 403) {
            alert("Session expired or access denied. Please login again.");
            localStorage.removeItem("token");
            localStorage.removeItem("role");
            window.location.href = "index.html";
            return;
        }

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Unable to load profile.");
            return;
        }

        document.getElementById("name").textContent =
            data.user.name;

        document.getElementById("email").textContent =
            data.user.email;

        document.getElementById("phone").textContent =
            data.phone;

        document.getElementById("rollNumber").textContent =
            data.rollNumber;

        document.getElementById("department").textContent =
            data.department;

        document.getElementById("graduationYear").textContent =
            data.graduationYear;

        document.getElementById("cgpa").textContent =
            data.cgpa;

    } catch (error) {

        alert("Unable to connect to the server.");
        console.error(error);

    }

});
