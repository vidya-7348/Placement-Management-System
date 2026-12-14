
document.addEventListener("DOMContentLoaded", async function () {

    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first.");
        window.location.href = "index.html";
        return;
    }

    const headers = {
        "Authorization": "Bearer " + token
    };

    const tableBody = document.getElementById("applicationTableBody");

    try {

        // Load student profile and applications
        const [profileResponse, applicationsResponse] = await Promise.all([

            fetch("/students/my-profile", {
                method: "GET",
                headers: headers
            }),

            fetch("/applications/my-applications", {
                method: "GET",
                headers: headers
            })

        ]);

        if (profileResponse.status === 401 ||
            profileResponse.status === 403 ||
            applicationsResponse.status === 401 ||
            applicationsResponse.status === 403) {

            alert("Session expired. Please login again.");

            localStorage.removeItem("token");
            localStorage.removeItem("role");

            window.location.href = "index.html";
            return;
        }

        if (!profileResponse.ok || !applicationsResponse.ok) {
            throw new Error("Unable to load application details.");
        }

        const profile = await profileResponse.json();
        const applications = await applicationsResponse.json();

        // Display student name
        document.getElementById("studentName").textContent =
            profile.user.name;

        // Calculate statistics
        const totalApplications = applications.length;

        const pendingApplications = applications.filter(function (application) {
            return application.status === "PENDING";
        }).length;

        const shortlistedApplications = applications.filter(function (application) {
            return application.status === "SHORTLISTED";
        }).length;

        // Display statistics
        document.getElementById("totalApplications").textContent =
            totalApplications;

        document.getElementById("pendingApplications").textContent =
            pendingApplications;

        document.getElementById("shortlistedApplications").textContent =
            shortlistedApplications;

        // Display application records
        displayApplications(applications);

    } catch (error) {

        console.error(error);

        tableBody.innerHTML = "";

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.textContent = error.message ||
            "Unable to connect to the server.";

        row.appendChild(cell);
        tableBody.appendChild(row);

    }

    // Display applications in table
    function displayApplications(applications) {

        tableBody.innerHTML = "";

        if (applications.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 4;
            cell.textContent = "You haven't applied for any jobs yet.";

            row.appendChild(cell);
            tableBody.appendChild(row);

            return;
        }

        applications.forEach(function (application) {

            const row = document.createElement("tr");

            const jobTitle = document.createElement("td");
            jobTitle.textContent = application.job.jobTitle;

            const companyName = document.createElement("td");
            companyName.textContent =
                application.job.company.companyName;

            const appliedDate = document.createElement("td");
            appliedDate.textContent = application.appliedDate;

            const status = document.createElement("td");

            status.textContent = application.status;

            status.className = "status-" +
                application.status.toLowerCase();

            row.appendChild(jobTitle);
            row.appendChild(companyName);
            row.appendChild(appliedDate);
            row.appendChild(status);

            tableBody.appendChild(row);

        });
    }

});
