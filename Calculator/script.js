let display = document.getElementById("display");
let result = document.getElementById("result");

function appendValue(value) {
    display.value += value;
    updateResult();
}

function clearDisplay() {
    display.value = "";
    result.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    updateResult();
}

function calculate() {
    try {
        let res = eval(display.value);
        result.value = res;
        display.value = res; // optional, to show result in display
    } catch {
        result.value = "Error";
    }
}

function updateResult() {
    try {
        result.value = eval(display.value);
    } catch {
        result.value = "";
    }
}

// 🔥 Keyboard Support (Bonus)
document.addEventListener("keydown", function(e) {
    if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
        appendValue(e.key);
    } else if (e.key === "Enter") {
        calculate();
    } else if (e.key === "Backspace") {
        deleteLast();
    } else if (e.key === "Escape") {
        clearDisplay();
    }
});