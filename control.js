
function ayanpres() {

    let nameInput = document.getElementById("idname").value;
    let passwordInput = document.getElementById("idPwd").value;

    let storename = "ayan";
    let storepassword = "123";

    let space1 = document.getElementById("idDiv1");
    let space2 = document.getElementById("idDiv2");

    // Clear previous messages and inputs
    space1.innerHTML = "";
    space2.innerHTML = "";

    if (
        nameInput.toLowerCase() === storename &&
        passwordInput === storepassword
    ) {

        // Success message box
        let message = document.createElement("div");
        message.textContent = "✓ Login successful";

        message.style.cssText = `
            display: inline-block;
            background: #e8f5e9;
            color: #256029;
            border: 1px solid #a5d6a7;
            border-radius: 6px;
            padding: 8px 12px;
            font-size: 13px;
            font-family: Arial, sans-serif;
            margin: 5px 0;
        `;

        space1.appendChild(message);

        // Create city input
        let newInput = document.createElement("input");
        newInput.placeholder = "Enter your city name";

        space1.appendChild(newInput);

    } else {

        // Failure message box
        let message = document.createElement("div");
        message.textContent = "✕ Login failed. Please try again.";

        message.style.cssText = `
            display: inline-block;
            background: #ffebee;
            color: #b71c1c;
            border: 1px solid #ef9a9a;
            border-radius: 6px;
            padding: 8px 12px;
            font-size: 13px;
            font-family: Arial, sans-serif;
            margin: 5px 0;
        `;

        space2.appendChild(message);

        // Create Try Again button
        let newButton = document.createElement("button");
        newButton.textContent = "Try Again";

        newButton.style.cssText = `
            display: block;
            margin-top: 6px;
            padding: 5px 10px;
            cursor: pointer;
        `;

       newButton.onclick = function () {
    

function ayanpres() {

    let nameInput = document.getElementById("idname").value;
    let passwordInput = document.getElementById("idPwd").value;

    let storename = "ayan";
    let storepassword = "123";

    let space1 = document.getElementById("idDiv1");
    let space2 = document.getElementById("idDiv2");

    // Clear previous messages and inputs
    space1.innerHTML = "";
    space2.innerHTML = "";

    if (
        nameInput.toLowerCase() === storename &&
        passwordInput === storepassword
    ) {

        // Success message box
        let message = document.createElement("div");
        message.textContent = "✓ Login successful";

        message.style.cssText = `
            display: inline-block;
            background: #e8f5e9;
            color: #256029;
            border: 1px solid #a5d6a7;
            border-radius: 6px;
            padding: 8px 12px;
            font-size: 13px;
            font-family: Arial, sans-serif;
            margin: 5px 0;
        `;

        space1.appendChild(message);

        // Create city input
        let newInput = document.createElement("input");
        newInput.placeholder = "Enter your city name";

        space1.appendChild(newInput);

    } else {

        // Failure message box
        let message = document.createElement("div");
        message.textContent = "✕ Login failed. Please try again.";

        message.style.cssText = `
            display: inline-block;
            background: #ffebee;
            color: #b71c1c;
            border: 1px solid #ef9a9a;
            border-radius: 6px;
            padding: 8px 12px;
            font-size: 13px;
            font-family: Arial, sans-serif;
            margin: 5px 0;
        `;

        space2.appendChild(message);

        // Create Try Again button
        let newButton = document.createElement("button");
        newButton.textContent = "Try Again";

        newButton.style.cssText = `
            display: block;
            margin-top: 6px;
            padding: 5px 10px;
            cursor: pointer;
        `;

        // Open the picture when clicked
        newButton.onclick = function () {
            window.open("pics/ayaan.jpg", "_blank");
        };

        space2.appendChild(newButton);
    }
}

};

        space2.appendChild(newButton);
    }
}
