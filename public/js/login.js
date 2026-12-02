
let loginForm = document.querySelector("#loginForm");

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let email = document.querySelector("#email").value;
    let password = document.querySelector("#password").value;

    // Get registered users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Find matching user
    let loggedInUser = users.find((user) => {
        return user.email === email && user.password === password;
    });

    if (loggedInUser) {
        localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

        alert("Login successful!");

        window.location.href = "/";
    } else {
        alert("Invalid email or password!");
    }
});
