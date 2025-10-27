// Selecting elements
let signupBtn = document.getElementById("signupBtn");
let loginBtn = document.getElementById("loginBtn");
let nameField = document.getElementById("nameField");
let title = document.getElementById("title");

// Switch to Login mode
loginBtn.onclick = function () {
    nameField.style.maxHeight = "0";
    title.innerHTML = "Login";
    signupBtn.classList.add("disable");
    loginBtn.classList.remove("disable");

};
// Go to Dashboard on Login 
loginBtn.onclick = function goToDashboard() {
      window.location.href = "patient-dashboard.html";
    };

// Switch to Signup mode
signupBtn.onclick = function() {
    nameField.style.maxHeight = "60px";
    title.innerHTML = "Sign Up";
    loginBtn.classList.add("disable");
    signupBtn.classList.remove("disable");
};
// Go to DoctorDashboard on Login 
signupBtn.onclick = function goToDoctorDashboard() {
      window.location.href = "doctor-dashboard.html";
    };

