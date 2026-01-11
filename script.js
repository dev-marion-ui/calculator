const display = document.getElementById("display");

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function clearEntry() {
    // Removes the last number or operator
    display.value = display.value.slice(0, -1);
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function toggleSign() {
    if (display.value === "") return;

    // If the entire expression is a number
    if (!isNaN(display.value)) {
        display.value = String(Number(display.value) * -1);
    }
}

function calculate() {
    try {
        if (display.value === "") return;

        const result = eval(display.value);
        display.value = result;
    } catch (error) {
        display.value = "Error";
        setTimeout(clearDisplay, 1000);
    }
}
