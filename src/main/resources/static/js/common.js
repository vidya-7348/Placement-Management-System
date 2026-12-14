
document.addEventListener("DOMContentLoaded", function () {

    // Logout functionality
    const logoutButton = document.getElementById("logoutButton");
    const dropdownLogout = document.getElementById("dropdownLogout");

    function logout() {

        const confirmLogout = confirm("Are you sure you want to logout?");

        if (confirmLogout) {

            localStorage.removeItem("token");
            localStorage.removeItem("role");

            alert("Logged out successfully!");

            window.location.href = "index.html";
        }
    }

    if (logoutButton) {
        logoutButton.addEventListener("click", logout);
    }

    if (dropdownLogout) {
        dropdownLogout.addEventListener("click", logout);
    }


    // Profile dropdown functionality
    const profileButton = document.getElementById("profileButton");
    const profileMenu = document.getElementById("profileMenu");

    if (profileButton && profileMenu) {

        profileButton.addEventListener("click", function () {
            profileMenu.classList.toggle("show");
        });

        document.addEventListener("click", function (event) {

            if (
                !profileButton.contains(event.target) &&
                !profileMenu.contains(event.target)
            ) {
                profileMenu.classList.remove("show");
            }

        });

    }

});
