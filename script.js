// DOM Elements - all the elements we need from HTML
const passwordInput = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthDisplay = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateButton = document.getElementById("generate-btn");
const copyButton = document.getElementById("copy-btn");
const strengthBar = document.querySelector(".strength-bar");
const strengthText = document.querySelector(".strength-container p");
const strengthLabel = document.getElementById("stregth-label");

// Character sets
const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const numberCharacters = "0123456789";
const symbolCharacters = "!@#$%^&*()-_=+[]{}|;:,.<>?/";


lengthSlider.addEventListener("input", () => {
    lengthDisplay.textContent = lengthSlider.value;
})

generateButton.addEventListener("click", makePassword)

function makePassword() {

    const length = Number(lengthSlider.value)
    const includeUppercase = uppercaseCheckbox.checked
    const includeLowercase = lowercaseCheckbox.checked

    const includeNumbers = numbersCheckbox.checked

    const includeSymbols = symbolsCheckbox.checked

    if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols) {
        alert("Please select at least one char type")
        return;
    }

    const newPassword = createRandomPassword(length, includeLowercase, includeUppercase, includeNumbers, includeSymbols);

    passwordInput.value = newPassword;
    updateStrengthMeter(newPassword)



}
function updateStrengthMeter(password) {
    const passwordLegth = password.length
    const hasUppercase = /[A-Z]/.test(password)
    const haslowercase = /[a-z]/.test(password)
    const hasnumbers = /[0-9]/.test(password)
    const hassymbols = /[!@#$%^&*()\-_=+\[\]{}|;:,.<>?\/\\]/.test(password);

    let strengthSocre = 0;

    strengthSocre += Math.min(passwordLegth * 2, 40)

    if (hasUppercase) strengthSocre += 15
    if (haslowercase) strengthSocre += 15
    if (hasnumbers) strengthSocre += 15
    if (hassymbols) strengthSocre += 15

    if (passwordLegth < 8) {
        strengthSocre = Math.min(strengthSocre, 40)
    }

    const safeScore = Math.max(5, Math.min(100, strengthSocre))

    strengthBar.style.width = safeScore + "%"

    let strengthLabelTxt = ""
    let barColor = ""

    if (strengthSocre < 40) {

        barColor = "#fc8181"
        strengthLabelTxt = "Weak"
    }
    else if (strengthSocre < 70) {

        barColor = "#fbd38d"
        strengthLabelTxt = "Medium"
    } else {
        barColor = "#68d391"
        strengthLabelTxt = "Strong"
    }

    strengthBar.style.backgroundColor = barColor;
    strengthLabel.textContent = strengthLabelTxt;

}

function createRandomPassword(length, includeLowercase, includeUppercase, includeNumbers, includeSymbols) {
    let allCharacters = "";
    if (includeUppercase) {
        allCharacters += uppercaseLetters
    }
    if (includeLowercase) {
        allCharacters += lowercaseLetters;
    }
    if (includeNumbers) {
        allCharacters += numberCharacters;
    }
    if (includeSymbols) {
        allCharacters += symbolCharacters;
    }

    let password = ""

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allCharacters.length)
        password += allCharacters[randomIndex]
    }
    return password
}

window.addEventListener("DOMContentLoaded", makePassword);

copyButton.addEventListener("click", () => {
    if (!passwordInput.value) return;

    navigator.clipboard.writeText(passwordInput.value).then(() => showCopySuccess()).catch((error) => console.log("Could not copy: ", error))
})

function showCopySuccess() {
    copyButton.classList.remove("far", "fa-copy")
    copyButton.classList.add("fas", "fa-check")
    copyButton.style.color = "#48bb78"


    setTimeout(() => {
        copyButton.classList.remove("fas", "fa-check")
        copyButton.classList.add("far", "fa-copy")
        copyButton.style.color = ""
    }, 1500)

}