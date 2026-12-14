
document.addEventListener("DOMContentLoaded", function () {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    const tableBody = document.getElementById("companyTableBody");

    const addCompanyButton = document.getElementById("addCompanyButton");
    const addCompanySection = document.getElementById("addCompanySection");
    const addCompanyForm = document.getElementById("addCompanyForm");
    const cancelCompanyButton = document.getElementById("cancelCompanyButton");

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

    // Load all companies
    async function loadCompanies() {

        try {

            const response = await fetch("/companies/all", {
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
                throw new Error("You are not authorized to view companies.");
            }

            if (!response.ok) {
                throw new Error("Unable to load companies.");
            }

            const companies = await response.json();

            displayCompanies(companies);

        } catch (error) {

            console.error(error);

            tableBody.innerHTML = "";

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 6;
            cell.textContent = error.message;

            row.appendChild(cell);
            tableBody.appendChild(row);
        }
    }

    // Display companies
    function displayCompanies(companies) {

        tableBody.innerHTML = "";

        if (companies.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 6;
            cell.textContent = "No companies found.";

            row.appendChild(cell);
            tableBody.appendChild(row);

            return;
        }

        companies.forEach(function (company) {

            const row = document.createElement("tr");

            const id = document.createElement("td");
            id.textContent = company.companyId;

            const name = document.createElement("td");
            name.textContent = company.companyName;

            const location = document.createElement("td");
            location.textContent = company.location;

            const email = document.createElement("td");
            email.textContent = company.email;

            const website = document.createElement("td");
            website.textContent = company.website;

            const action = document.createElement("td");

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";

            deleteButton.addEventListener("click", function () {
                deleteCompany(company.companyId);
            });

            action.appendChild(deleteButton);

            row.appendChild(id);
            row.appendChild(name);
            row.appendChild(location);
            row.appendChild(email);
            row.appendChild(website);
            row.appendChild(action);

            tableBody.appendChild(row);

        });
    }

    // Open Add Company form
    addCompanyButton.addEventListener("click", function () {

        addCompanySection.style.display = "block";

        addCompanySection.scrollIntoView({
            behavior: "smooth"
        });

    });

    // Close Add Company form
    cancelCompanyButton.addEventListener("click", function () {

        addCompanyForm.reset();
        addCompanySection.style.display = "none";

    });

    // Add new company
    addCompanyForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const companyData = {
            companyName: document.getElementById("companyName").value.trim(),
            location: document.getElementById("location").value.trim(),
            email: document.getElementById("email").value.trim(),
            website: document.getElementById("website").value.trim()
        };

        try {

            const response = await fetch("/companies/add", {
                method: "POST",
                headers: {
                    "Authorization": "Bearer " + token,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(companyData)
            });

            if (response.status === 401) {

                alert("Session expired. Please login again.");

                localStorage.removeItem("token");
                localStorage.removeItem("role");

                window.location.href = "index.html";
                return;
            }

            if (response.status === 403) {
                alert("You are not authorized to add companies.");
                return;
            }

            if (!response.ok) {

                const message = await response.text();

                alert(message || "Unable to add company.");
                return;
            }

            alert("Company added successfully!");

            addCompanyForm.reset();
            addCompanySection.style.display = "none";

            loadCompanies();

        } catch (error) {

            console.error(error);
            alert("Unable to connect to the server.");

        }

    });

    // Delete company
    async function deleteCompany(companyId) {

        const confirmDelete = confirm(
            "Are you sure you want to delete this company?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            const response = await fetch("/companies/delete/" + companyId, {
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

            if (response.status === 403) {
                alert("You are not authorized to delete companies.");
                return;
            }

            if (!response.ok) {

                const message = await response.text();

                alert(message || "Unable to delete company.");
                return;
            }

            alert("Company deleted successfully!");

            loadCompanies();

        } catch (error) {

            console.error(error);
            alert("Unable to connect to the server.");

        }
    }

    // Initial company loading
    loadCompanies();

});
