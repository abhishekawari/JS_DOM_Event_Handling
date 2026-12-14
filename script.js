// Get HTML Elements
const greeting = document.getElementById("greeting");
const nameInput = document.getElementById("nameInput");
const greetButton = document.getElementById("greetButton");
const message = document.getElementById("message");

// Greeting Button Event
greetButton.addEventListener("click", function () {

    // Get User Name
    const name = nameInput.value.trim();

    // Check Empty Input
    if (name === "") {
        message.textContent = "Please enter your name!";
        nameInput.focus();
        return;
    }

    // Change Greeting Message
    greeting.textContent = "Hello, " + name + "!";

    message.textContent = "Nice to meet you, " + name + "!";
});

// Press Enter to Greet
nameInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        greetButton.click();
    }

});

// Get All Colour Boxes
const colorBoxes = document.querySelectorAll(".color-box");

// Add Click Event to Every Box
colorBoxes.forEach(function (box) {

    box.addEventListener("click", function () {

        // Get Selected Colour
        const selectedColor = box.getAttribute("data-color");

        // Change Box Background Colour
        box.style.backgroundColor = selectedColor;

        // Change Text Colour
        if (selectedColor === "yellow") {
            box.style.color = "black";
        } else {
            box.style.color = "white";
        }

        // Highlight Selected Box
        colorBoxes.forEach(function (item) {
            item.classList.remove("active");
        });

        box.classList.add("active");

    });

});