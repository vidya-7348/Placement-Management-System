
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        try {

            const response = await fetch("/users/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Invalid email or password");
                return;
            }

            // Store login details
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);

            alert("Login successful!");

            // Redirect based on role
            if (data.role === "ADMIN") {
                window.location.href = "admin-dashboard.html";
            } else if (data.role === "STUDENT") {
                window.location.href = "student-dashboard.html";
            } else {
                alert("Invalid user role");
            }

        } catch (error) {
            alert("Unable to connect to the server. Please try again.");
            console.error(error);
        }

    });

});
