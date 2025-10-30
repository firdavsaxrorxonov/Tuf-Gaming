

const img1 = document.querySelector('#t-1')
const img2 = document.querySelector('#t-2')
const img3 = document.querySelector('#t-3')

document.querySelector('#t-1 #next').addEventListener('click', function () {
    img1.style.display = 'none'
    img2.style.display = 'flex'
})

document.querySelector('#t-2 #next').addEventListener('click', function () {
    img2.style.display = 'none'
    img3.style.display = 'flex'
})

document.querySelector('#t-3 #next').addEventListener('click', function () {
    img3.style.display = 'none'
    img1.style.display = 'flex'
})



document.querySelector('#t-1 #prev').addEventListener('click', function () {
    img1.style.display = 'none'
    img3.style.display = 'flex'
})

document.querySelector('#t-2 #prev').addEventListener('click', function () {
    img2.style.display = 'none'
    img1.style.display = 'flex'
})

document.querySelector('#t-3 #prev').addEventListener('click', function () {
    img3.style.display = 'none'
    img2.style.display = 'flex'
})
