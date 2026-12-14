
document.addEventListener("DOMContentLoaded", function () {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "ADMIN") {
        alert("Admin login required.");
        window.location.href = "index.html";
        return;
    }

    const headers = {
        "Authorization": "Bearer " + token
    };

    const companySelect = document.getElementById("company");
    const jobTableBody = document.getElementById("jobTableBody");
    const addJobButton = document.getElementById("addJobButton");
    const addJobSection = document.getElementById("addJobSection");
    const addJobForm = document.getElementById("addJobForm");
    const cancelJobButton = document.getElementById("cancelJobButton");

    // Load companies into dropdown
    async function loadCompanies() {

        try {
            const response = await fetch("/companies/all", {
                method: "GET",
                headers: headers
            });

            if (!response.ok) {
                throw new Error("Unable to load companies.");
            }

            const companies = await response.json();

            companySelect.innerHTML =
                '<option value="">Select Company</option>';

            companies.forEach(function (company) {

                const option = document.createElement("option");

                option.value = company.companyId;
                option.textContent = company.companyName;

                companySelect.appendChild(option);
            });

        } catch (error) {
            alert(error.message);
        }
    }

    // Load all jobs
    async function loadJobs() {

        try {
            const response = await fetch("/jobs/all", {
                method: "GET",
                headers: headers
            });

            if (response.status === 401 || response.status === 403) {
                throw new Error("You are not authorized to view jobs.");
            }

            if (!response.ok) {
                throw new Error("Unable to load jobs.");
            }

            const jobs = await response.json();

            jobTableBody.innerHTML = "";

            if (jobs.length === 0) {
                jobTableBody.innerHTML =
                    '<tr><td colspan="8">No jobs available.</td></tr>';
                return;
            }

            jobs.forEach(function (job) {

                const row = document.createElement("tr");

                const companyName = job.company
                    ? job.company.companyName
                    : "N/A";

                row.innerHTML = `
                    <td>${job.jobId}</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>${job.minCgpa}</td>
                    <td>${job.graduationYear}</td>
                    <td>${job.lastDate}</td>
                    <td>
                        <button type="button"
                                class="delete-button"
                                data-id="${job.jobId}">
                            Delete
                        </button>
                    </td>
                `;

                row.children[1].textContent = companyName;
                row.children[2].textContent = job.jobTitle;
                row.children[3].textContent = job.department;

                jobTableBody.appendChild(row);
            });

        } catch (error) {
            jobTableBody.innerHTML =
                '<tr><td colspan="8">Unable to load jobs.</td></tr>';

            alert(error.message);
        }
    }

    // Show Add Job form
    addJobButton.addEventListener("click", function () {

        addJobSection.style.display = "block";
        addJobButton.style.display = "none";

    });

    // Cancel Add Job
    cancelJobButton.addEventListener("click", function () {

        addJobForm.reset();
        addJobSection.style.display = "none";
        addJobButton.style.display = "inline-block";

    });

    // Add new job
    addJobForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const jobData = {

            company: {
                companyId: Number(companySelect.value)
            },

            jobTitle: document.getElementById("jobTitle").value.trim(),

            description: document.getElementById("description").value.trim(),

            minCgpa: Number(document.getElementById("minCgpa").value),

            department: document.getElementById("department").value.trim(),

            graduationYear: Number(
                document.getElementById("graduationYear").value
            ),

            lastDate: document.getElementById("lastDate").value

        };

        try {

            const response = await fetch("/jobs/add", {

                method: "POST",

                headers: {
                    ...headers,
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(jobData)

            });

            if (response.status === 401 || response.status === 403) {
                throw new Error("You are not authorized to add jobs.");
            }

            if (!response.ok) {
                const errorMessage = await response.text();
                throw new Error(errorMessage || "Unable to add job.");
            }

            alert("Job added successfully!");

            addJobForm.reset();
            addJobSection.style.display = "none";
            addJobButton.style.display = "inline-block";

            loadJobs();

        } catch (error) {
            alert(error.message);
        }

    });

    // Delete job
    jobTableBody.addEventListener("click", async function (event) {

        if (!event.target.classList.contains("delete-button")) {
            return;
        }

        const jobId = event.target.dataset.id;

        const confirmDelete = confirm(
            "Are you sure you want to delete this job?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            const response = await fetch(
                "/jobs/delete/" + jobId,
                {
                    method: "DELETE",
                    headers: headers
                }
            );

            if (response.status === 401 || response.status === 403) {
                throw new Error("You are not authorized to delete jobs.");
            }

            if (!response.ok) {
                const errorMessage = await response.text();
                throw new Error(errorMessage || "Unable to delete job.");
            }

            alert("Job deleted successfully!");

            loadJobs();

        } catch (error) {
            alert(error.message);
        }

    });

    // Initial loading
    loadCompanies();
    loadJobs();

});
