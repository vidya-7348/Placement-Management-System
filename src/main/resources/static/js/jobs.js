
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

    const jobList = document.getElementById("jobList");
    const searchInput = document.getElementById("searchJob");
    const searchButton = document.getElementById("searchButton");

    let allJobs = [];

    // Load student name and jobs
    async function loadJobs() {

        try {

            const [profileResponse, jobsResponse] = await Promise.all([
                fetch("/students/my-profile", {
                    method: "GET",
                    headers: headers
                }),

                fetch("/jobs/all", {
                    method: "GET",
                    headers: headers
                })
            ]);

            if (profileResponse.status === 401 || profileResponse.status === 403 ||
                jobsResponse.status === 401 || jobsResponse.status === 403) {

                alert("Session expired. Please login again.");

                localStorage.removeItem("token");
                localStorage.removeItem("role");

                window.location.href = "index.html";
                return;
            }

            if (!profileResponse.ok || !jobsResponse.ok) {
                throw new Error("Unable to load jobs.");
            }

            const profile = await profileResponse.json();
            allJobs = await jobsResponse.json();

            document.getElementById("studentName").textContent =
                profile.user.name;

            displayJobs(allJobs);

        } catch (error) {

            console.error(error);
            jobList.textContent = error.message ||
                "Unable to connect to the server.";

        }
    }

    // Display job cards
    function displayJobs(jobs) {

        jobList.innerHTML = "";

        if (jobs.length === 0) {
            jobList.textContent = "No job opportunities available.";
            return;
        }

        jobs.forEach(function (job) {

            const jobCard = document.createElement("div");
            jobCard.className = "job-card";

            const companyName = job.company
                ? job.company.companyName
                : "Company";

            const details = document.createElement("div");
            details.className = "job-details";

            const title = document.createElement("h3");
            title.textContent = job.jobTitle;

            const company = document.createElement("p");
            company.textContent = "Company: " + companyName;

            const department = document.createElement("p");
            department.textContent = "Department: " + job.department;

            const cgpa = document.createElement("p");
            cgpa.textContent = "Minimum CGPA: " + job.minCgpa;

            const graduationYear = document.createElement("p");
            graduationYear.textContent =
                "Graduation Year: " + job.graduationYear;

            const deadline = document.createElement("p");
            deadline.textContent = "Last Date: " + job.lastDate;

            const description = document.createElement("p");
            description.textContent = job.description;

            const applyButton = document.createElement("button");
            applyButton.type = "button";
            applyButton.textContent = "Apply Now";

            applyButton.addEventListener("click", function () {
                applyForJob(job.jobId);
            });

            details.appendChild(title);
            details.appendChild(company);
            details.appendChild(department);
            details.appendChild(cgpa);
            details.appendChild(graduationYear);
            details.appendChild(deadline);
            details.appendChild(description);
            details.appendChild(applyButton);

            jobCard.appendChild(details);

            jobList.appendChild(jobCard);

        });
    }

    // Search jobs
    function searchJobs() {

        const searchValue = searchInput.value.trim().toLowerCase();

        const filteredJobs = allJobs.filter(function (job) {

            return job.jobTitle.toLowerCase().includes(searchValue) ||
                job.department.toLowerCase().includes(searchValue);

        });

        displayJobs(filteredJobs);
    }

    searchButton.addEventListener("click", searchJobs);

    searchInput.addEventListener("input", searchJobs);

    // Apply for a job
    async function applyForJob(jobId) {

        const confirmApply = confirm(
            "Are you sure you want to apply for this job?"
        );

        if (!confirmApply) {
            return;
        }

        try {

            const response = await fetch("/applications/apply", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify({
                    job: {
                        jobId: jobId
                    }
                })
            });

            const data = await response.json();

            if (response.status === 401 || response.status === 403) {
                alert("Unable to apply. Please login again.");
                return;
            }

            if (!response.ok) {
                alert(data.message || "Unable to apply for this job.");
                return;
            }

            alert("Application submitted successfully!");

        } catch (error) {

            console.error(error);
            alert("Unable to connect to the server.");

        }
    }

    loadJobs();

});
