const input = document.querySelector('#input');
const counter = document.querySelector('#counter')

input.addEventListener("input", function () {
    const length = input.value.length;
    counter.textContent = length;
});