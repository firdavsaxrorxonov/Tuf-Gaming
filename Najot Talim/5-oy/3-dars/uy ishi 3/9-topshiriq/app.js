
const button = document.querySelector('.button')
const buttons = document.querySelector('#btns')

let isClick = true;
button.addEventListener('click', function () {
    if (isClick) {
        buttons.style.opacity = '0'
        isClick = false
    } else {
        buttons.style.opacity = '1'
        isClick = true
    }
})
