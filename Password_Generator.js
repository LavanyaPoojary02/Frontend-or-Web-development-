
const passwordInput = document.getElementById("password");
const lengthInput = document.getElementById("length");

const uppercaseInput = document.getElementById("uppercase");
const lowercaseInput = document.getElementById("lowercase");
const numbersInput = document.getElementById("numbers");
const symbolInput = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

// Generate Password
generateBtn.addEventListener("click", function() {

    const passwordLength = Number(lengthInput.value);

    const includeUppercase = uppercaseInput.checked;
    const includeLowercase = lowercaseInput.checked;
    const includeNumbers = numbersInput.checked;
    const includeSymbols = symbolInput.checked;

    let characters = "";
    if (includeUppercase) {
        characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }
    if (includeLowercase) {
        characters += "abcdefghijklmnopqrstuvwxyz";
    }
    if (includeNumbers) {
        characters += "0123456789";
    }
    if (includeSymbols) {
        characters += "!@#$%^&*";
    }
    if (characters.length === 0) {
        alert("Please select at least one character option!");
        return;
    }
    if (passwordLength < 4 || passwordLength > 30) {
        alert("Password length must be between 4 and 30!");
        return;
    }
    let password = "";

    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    passwordInput.value = password;

});
copyBtn.addEventListener("click", function() {

    if (passwordInput.value === "") {
        alert("Please generate a password first!");
        return;
    }

    navigator.clipboard.writeText(passwordInput.value)
        .then(function() {
            alert("Password copied successfully!");
        })
        .catch(function() {
            alert("Unable to copy password.");
        });

});
