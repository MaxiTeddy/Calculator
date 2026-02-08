const display = document.getElementById("display");

function appendNumber(number) {
    display.value += number;
}

function clearScreen() {
    display.value = "";
}

function add(operator) {
    display.value += operator;
}
function divide() {
    display.value += "/";
}

function multiply() {
    display.value += "*";
}

function subtract() {
    display.value += "-";
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

