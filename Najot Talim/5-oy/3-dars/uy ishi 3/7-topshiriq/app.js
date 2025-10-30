function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function createSquare() {
    const container = document.getElementById("square-container");

    const square = document.createElement("div");
    square.className = "square";

    square.style.backgroundColor = getRandomColor();
    square.style.left = Math.random() * (container.offsetWidth - 50) + "px";
    square.style.top = Math.random() * (container.offsetHeight - 50) + "px";

    container.appendChild(square);
}