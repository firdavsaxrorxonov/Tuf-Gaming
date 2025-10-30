const overlay = document.getElementById('overlay');
const toggleButton = document.getElementById('toggle');

toggleButton.addEventListener('click', () => {
    if (overlay.classList.contains('active')) {
        overlay.classList.remove('active');
        toggleButton.textContent = 'Chiroqni yoqish';
    } else {
        overlay.classList.add('active');
        toggleButton.textContent = 'Chiroqni o‘chirish';
    }
});

document.addEventListener('mousemove', (element) => {
    if (overlay.classList.contains('active')) {
        overlay.style.background = `radial-gradient(circle at ${element.clientX}px ${element.clientY}px, transparent 100px, black 150px)`;
    }
});
