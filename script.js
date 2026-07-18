const display = document.getElementById("display");

const buttons = document.querySelectorAll(".buttons button");

let currentInput = "";

// Button Click Events
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent.trim();

        switch (value) {

            case "C":
                clearDisplay();
                break;

            case "=":
                calculate();
                break;

            case "%":
                percentage();
                break;

            case "":
                deleteLast();
                break;

            default:
                if (button.classList.contains("delete")) {
                    deleteLast();
                } else {
                    appendValue(value);
                }
        }
    });
});

// Display Input
function appendValue(value) {
    currentInput += value;
    display.value = currentInput;
}

// Calculate
function calculate() {

    if (currentInput === "") return;

    try {

        currentInput = eval(currentInput).toString();
        display.value = currentInput;

    } catch {

        display.value = "Error";
        currentInput = "";
    }
}

// Clear
function clearDisplay() {

    currentInput = "";
    display.value = "";

}

// Delete
function deleteLast() {

    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;

}

// Percentage
function percentage() {

    if (currentInput === "") return;

    try {

        currentInput = (eval(currentInput) / 100).toString();
        display.value = currentInput;

    } catch {

        display.value = "Error";
        currentInput = "";
    }

}

// Keyboard Support
document.addEventListener("keydown", (e) => {

    const key = e.key;

    if (!isNaN(key) || "+-*/.".includes(key)) {

        appendValue(key);

    }

    else if (key === "Enter") {

        e.preventDefault();
        calculate();

    }

    else if (key === "Backspace") {

        deleteLast();

    }

    else if (key === "Escape") {

        clearDisplay();

    }

    else if (key === "%") {

        percentage();

    }

});