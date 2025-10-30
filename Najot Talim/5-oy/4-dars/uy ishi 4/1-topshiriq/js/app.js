document.addEventListener("click", (event) => {
    const ball = document.getElementById("ball");
    const sound = document.getElementById("click-sound");
    const x = event.clientX;
    const y = event.clientY;

    sound.currentTime = 0;
    sound.play();

    ball.style.transition = "none";
    ball.style.transform = "translate(-50%, -50%)";

    setTimeout(() => {
        ball.style.transition = "transform 1s ease, top 1s ease, left 1s ease";
        ball.style.left = `${x}px`;
        ball.style.top = `${y}px`;
        ball.style.transform = "translate(-50%, -50%) rotate(360deg)";
    }, 10);
});
