function generatePassword()
{
    // Get user input values
    let name = document.getElementById("name").value;
    let pan = document.getElementById("pan").value;
    let dob = document.getElementById("dob").value;

    // Validation
    if(name === "" || pan === "" || dob === "")
    {
        alert("Please fill all fields");
        return;
    }

    // Remove spaces from name
    let cleanName = name.replace(/\s/g, "");

    // Extract DOB Parts
    let dobPart = dob.replaceAll("-", "");

    // Random Special Characters
    let specialChars = ["@", "#", "$", "&", "*"];
    let randomSpecial =
        specialChars[Math.floor(Math.random() * specialChars.length)];

    // Random Number
    let randomNumber =
        Math.floor(Math.random() * 100);

    // Generate Password
    let password =
        cleanName.substring(0,3).toUpperCase() +
        pan.substring(0,4) +
        dobPart.substring(2,6) +
        randomSpecial +
        randomNumber;

    // Display Password
    document.getElementById("passwordDisplay").innerHTML = password;

    // Check Password Strength
    checkStrength(password);
}

/* Password Strength Function */

function checkStrength(password)
{
    let strength = "";

    // Conditions
    let hasUpper = /[A-Z]/.test(password);
    let hasLower = /[a-z]/.test(password);
    let hasNumber = /[0-9]/.test(password);
    let hasSpecial = /[@#$&*]/.test(password);

    // Weak Password
    if(password.length < 8)
    {
        strength = "Weak";
    }

    // Medium Password
    else if(
        hasUpper &&
        hasNumber
    )
    {
        strength = "Medium";
    }

    // Strong Password
    if(
        hasUpper &&
        hasLower &&
        hasNumber &&
        hasSpecial &&
        password.length >= 12
    )
    {
        strength = "Strong";
    }

    // Display Strength
    let strengthDisplay =
        document.getElementById("strengthDisplay");

    strengthDisplay.innerHTML = strength;

    // Change Colors
    if(strength === "Weak")
    {
        strengthDisplay.style.color = "red";
    }
    else if(strength === "Medium")
    {
        strengthDisplay.style.color = "orange";
    }
    else
    {
        strengthDisplay.style.color = "green";
    }
}