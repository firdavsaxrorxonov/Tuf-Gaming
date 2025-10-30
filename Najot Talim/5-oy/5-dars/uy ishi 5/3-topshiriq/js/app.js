
const clock = document.getElementById("clock");
const startButton = document.getElementById("startButton");
const stopButton = document.getElementById("stopButton");
const resetButton = document.getElementById("resetButton");

let interval;
let seconds = 0;
let minutes = 0;
let hours = 0;
startButton.addEventListener("click", function () {
    interval = setInterval(function () {
        seconds = seconds + 1;
        if (seconds === 60) {
            seconds = 0;
            minutes = minutes + 1;
        }
        if (minutes === 60) {
            minutes = 0;
            hours = hours + 1;
        }
        updateClock();
    }, 1000);

    startButton.disabled = true;
    stopButton.disabled = false;
    resetButton.disabled = false;
});

stopButton.addEventListener("click", function () {
    clearInterval(interval);
    startButton.disabled = false;
    stopButton.disabled = true;
});

resetButton.addEventListener("click", function () {
    clearInterval(interval);
    seconds = 0;
    minutes = 0;
    hours = 0;
    updateClock();
    startButton.disabled = false;
    stopButton.disabled = true;
    resetButton.disabled = true;
});

function updateClock() {
    let hourString = hours;
    let minuteString = minutes;
    let secondString = seconds;

    if (hours < 10) {
        hourString = "0" + hours;
    }
    if (minutes < 10) {
        minuteString = "0" + minutes;
    }
    if (seconds < 10) {
        secondString = "0" + seconds;
    }

    clock.textContent = hourString + ":" + minuteString + ":" + secondString;
}
