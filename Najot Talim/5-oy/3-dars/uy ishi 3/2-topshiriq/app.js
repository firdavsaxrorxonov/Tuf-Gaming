
const hideBtn = document.querySelector('#hide');
const showBtn = document.querySelector('#show');
const text = document.querySelector('.text')

hideBtn.addEventListener('click', function () {
    text.style.opacity = '0'
})
showBtn.addEventListener('click', function () {
    text.style.opacity = '1'
})