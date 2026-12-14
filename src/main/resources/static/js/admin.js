
document.addEventListener("DOMContentLoaded", async function () {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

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

    try {

        // Fetch all dashboard data
        const [studentsResponse, companiesResponse,
            jobsResponse, applicationsResponse] = await Promise.all([

            fetch("/students/all", {
                method: "GET",
                headers: headers
            }),

            fetch("/companies/all", {
                method: "GET",
                headers: headers
            }),

            fetch("/jobs/all", {
                method: "GET",
                headers: headers
            }),

            fetch("/applications/all", {
                method: "GET",
                headers: headers
            })

        ]);

        const responses = [
            studentsResponse,
            companiesResponse,
            jobsResponse,
            applicationsResponse
        ];

        // Check authentication and authorization
        if (responses.some(response => response.status === 401)) {

            alert("Session expired. Please login again.");

            localStorage.removeItem("token");
            localStorage.removeItem("role");

            window.location.href = "index.html";
            return;
        }

        if (responses.some(response => response.status === 403)) {
            throw new Error("You are not authorized to access admin data.");
        }

        if (responses.some(response => !response.ok)) {
            throw new Error("Unable to load dashboard statistics.");
        }

        // Convert responses to JSON
        const students = await studentsResponse.json();
        const companies = await companiesResponse.json();
        const jobs = await jobsResponse.json();
        const applications = await applicationsResponse.json();

        // Display statistics
        document.getElementById("totalStudents").textContent =
            students.length;

        document.getElementById("totalCompanies").textContent =
            companies.length;

        document.getElementById("totalJobs").textContent =
            jobs.length;

        document.getElementById("totalApplications").textContent =
            applications.length;

    } catch (error) {

        console.error(error);

        document.getElementById("totalStudents").textContent = "-";
        document.getElementById("totalCompanies").textContent = "-";
        document.getElementById("totalJobs").textContent = "-";
        document.getElementById("totalApplications").textContent = "-";

        alert(error.message || "Unable to connect to the server.");

    }

});
