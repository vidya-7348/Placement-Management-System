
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

    try {

        // Fetch student profile
        const profileResponse = await fetch("/students/my-profile", {
            method: "GET",
            headers: headers
        });

        if (profileResponse.status === 401 || profileResponse.status === 403) {
            alert("Session expired. Please login again.");
            localStorage.removeItem("token");
            localStorage.removeItem("role");
            window.location.href = "index.html";
            return;
        }

        if (!profileResponse.ok) {
            throw new Error("Unable to load student profile.");
        }

        const profile = await profileResponse.json();

        document.getElementById("studentName").textContent =
            profile.user.name;

        document.getElementById("welcomeName").textContent =
            profile.user.name;


        // Fetch jobs and applications
        const [jobsResponse, applicationsResponse] = await Promise.all([

            fetch("/jobs/all", {
                method: "GET",
                headers: headers
            }),

            fetch("/applications/my-applications", {
                method: "GET",
                headers: headers
            })

        ]);

        if (jobsResponse.status === 401 || jobsResponse.status === 403 ||
            applicationsResponse.status === 401 || applicationsResponse.status === 403) {

            throw new Error("Unable to access dashboard data. Please check your login.");
        }

        if (!jobsResponse.ok || !applicationsResponse.ok) {
            throw new Error("Unable to load dashboard statistics.");
        }

        const jobs = await jobsResponse.json();
        const applications = await applicationsResponse.json();


        // Calculate dashboard statistics
        const totalJobs = jobs.length;

        const appliedJobs = applications.length;

        const shortlistedJobs = applications.filter(function (application) {
            return application.status === "SHORTLISTED";
        }).length;


        // Display statistics
        document.getElementById("totalJobs").textContent = totalJobs;

        document.getElementById("appliedJobs").textContent = appliedJobs;

        document.getElementById("shortlistedJobs").textContent = shortlistedJobs;


    } catch (error) {

        console.error(error);
        alert(error.message || "Unable to connect to the server.");

    }

});
