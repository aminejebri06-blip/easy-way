function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "Amine" && pass === "1234") {
        localStorage.setItem("loggedIn", "yes");
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").textContent = "Wrong username or password!";
    }
}
