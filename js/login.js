console.log("login.js loaded");

async function login() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let role = document.getElementById("role").value;

    if (username === "" || password === "") {
        alert("Please enter Username and Password.");
        return;
    }

    try {

        const response = await fetch("https://localhost:44377/api/Users/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        if (!response.ok) {
            alert("Invalid Username or Password");
            return;
        }

        const data = await response.json();

        if (data.user.role !== role) {
            alert("Role mismatch!");
            return;
        }

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(data.user)
        );

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    }
    catch (error) {

        console.error(error);

        alert("Server not running or CORS error");

    }
}