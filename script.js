function checkStrength() {
    let password = document.getElementById("password").value;
    let result = document.getElementById("result");

    let strength = 0;

    if (password.length >= 6) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[@$!%*?&]/)) strength++;

    if (strength <= 1) {
        result.textContent = "Weak Password ❌";
        result.style.color = "red";
    } else if (strength == 2 || strength == 3) {
        result.textContent = "Medium Password ⚠️";
        result.style.color = "orange";
    } else {
        result.textContent = "Strong Password ✅";
        result.style.color = "green";
    }
}