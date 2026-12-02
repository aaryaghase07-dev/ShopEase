
let signupForm = document.querySelector("#signupForm");

signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let name = document.querySelector("#name").value;
    let email = document.querySelector("#email").value;
    let password = document.querySelector("#password").value;
    let confirmPassword = document.querySelector("#confirmPassword").value;

    // Check password match
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    // Get existing users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    let existingUser = users.find((user) => user.email === email);

    if (existingUser) {
        alert("Email already registered!");
        return;
    }

    // Create new user
    let newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    // Save user
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");

    signupForm.reset();
});
