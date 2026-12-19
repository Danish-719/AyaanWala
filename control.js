function ayanpres() {
    const nameInput = document.getElementById("idname");
    const pwdInput = document.getElementById("idPwd");

    const name = nameInput.value.trim();
    const password = pwdInput.value;

    if (name === "") {
        alert("Please enter your name.");
        nameInput.focus();
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        pwdInput.focus();
        return false;
    }

    alert("Validation passed! Welcome, " + name + ".");
    return true;
}