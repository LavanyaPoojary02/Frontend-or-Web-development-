const changeBtn = document.getElementById("changeBtn");
const resetBtn = document.getElementById("resetBtn");
const colorCode = document.getElementById("colorCode");

changeBtn.addEventListener("click", function() {
    let randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");

    document.body.style.backgroundColor = randomColor;
    colorCode.textContent = "Current Color: " + randomColor;
});
resetBtn.addEventListener("click", function() {
    document.body.style.backgroundColor = "#F1F5F9";
    colorCode.textContent = "Current Color: #F1F5F9";
});