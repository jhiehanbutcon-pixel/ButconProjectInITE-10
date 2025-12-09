script.js
function goTo(url) {
    const loader = document.getElementById("loading-screen");
    loader.classList.add("active");

    setTimeout(() => {
        loader.classList.remove("active");
        window.location.href = url;
    }, 900);
}



/* LOGIN */
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "jhiehan" && pass === "hannyjhie") {
        localStorage.setItem("logged", "yes");
        goTo("home.html");
    } else {
        document.getElementById("error-msg").innerHTML = "Wrong username or password!";
    }
}

/* LOGOUT */
function logout() {
    localStorage.removeItem("logged");
    goTo("index.html");
}

if (restricted.includes(current)) {
    if (localStorage.getItem("logged") !== "yes") {
        window.location.href = "index.html";
    }
}

function openProject(n) {
    const modal = document.getElementById("modal");
    const img = document.getElementById("modal-img");
    const desc = document.getElementById("modal-desc");

    modal.style.display = "flex";

    if (n === 1) {
        img.src = "project 1.png";
        desc.innerHTML = "A simple Java program that uses Object-Oriented Programming (OOP) to create a quiz game.It uses classes, constructors, arrays, and methods to store questions and check answers. The program displays a menu, asks questions, and calculates points based on correct answers."
    }
    if (n === 2) {
        img.src = "project 2.png";
        desc.innerHTML = "A beginner-friendly Python program that asks the user for a grade and prints the result as “With Honors,” “Passed,” or “Failed.” This project uses input handling, if-elif-else conditions, and basic logic to determine a student’s performance.";
    }
    if (n === 3) {
        img.src = "project 3.png";
        desc.innerHTML = "A math activity where I used Google Sheets to compute values of quadratic equations and turn them into line graphs. I created tables of x and y values, highlighted minimum points, and plotted them to show the shape of a parabola.";
    }
}

function closeProject() {
    document.getElementById("modal").style.display = "none";
}