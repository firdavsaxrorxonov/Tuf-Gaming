

const text1 = document.querySelector('#text-1')
const text2 = document.querySelector('#text-2')
const text3 = document.querySelector('#text-3')

function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

text1.addEventListener('click', () => {
    text1.style.color = getRandomColor()
})
text2.addEventListener('click', () => {
    text2.style.color = getRandomColor()
})
text3.addEventListener('click', () => {
    text3.style.color = getRandomColor()
})