// screen ko pakar liya
let screen = document.getElementById("screen");

// button value add karna
function press(value) {
    screen.value = screen.value + value;
}

// sab clear
function clearAll() {
    screen.value = "";
}

// answer nikalna
function result() {
    try {
        screen.value = eval(screen.value);
    } catch {
        screen.value = "Error";
    }
}
