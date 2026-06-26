function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;

    if(username === "" || password === "" || role === "") {
        document.getElementById("message").innerHTML =
        "Please fill all details!";
        return;
    }

    // Admin Login
    if(role === "admin" &&
       username === "admin" &&
       password === "admin123") {

        window.location.href = "admin.html";
    }

    // Employee Login
    else if(role === "employee" &&
            username === "employee" &&
            password === "emp123") {

        window.location.href = "employee.html";
    }

    else{
        document.getElementById("message").innerHTML =
        "Invalid Credentials!";
    }
}
