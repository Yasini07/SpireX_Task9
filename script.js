let redButton = document.getElementById("red");
let greenButton = document.getElementById("green");
let blueButton = document.getElementById("blue");
let yellowButton = document.getElementById("yellow");
let resetButton = document.getElementById("reset");
let randomButton = document.getElementById("random");

let colorName = document.getElementById("colorName");

redButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "red";
    colorName.innerText = "Selected Color: Red";
});

greenButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "green";
    colorName.innerText = "Selected Color: Green";
});

blueButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "blue";
    colorName.innerText = "Selected Color: Blue";
});

yellowButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "yellow";
    colorName.innerText = "Selected Color: Yellow";
});

resetButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "#edf1f7";
    colorName.innerText = "Selected Color: Original";
});

randomButton.addEventListener("click", function() {
    let randomColor = "#" + Math.floor(Math.random() * 16777215)
        .toString(16).padStart(6, "0");

    document.body.style.backgroundColor = randomColor;
    colorName.innerText = "Selected Color: " + randomColor;
});