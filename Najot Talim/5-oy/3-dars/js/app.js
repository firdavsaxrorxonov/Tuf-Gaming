// const title = document.getElementById('hi')
// const tests = document.getElementsByClassName('test')
// const bytag = document.getElementsByTagName('p')

//Yangi usul
// const title = document.querySelector('#hi')
// const test = document.querySelector('p.test')
// const tests = document.querySelectorAll('.test')
// const tes = document.querySelector('.block .test a')
// console.log(title);

// const title = document.querySelector('#hi')

// title.style.color = 'red'
// title.style.backgroundColor = 'blue'
// title.style.textAlign = 'center'

// console.log(title.innerHTML);
// title.innerHTML = 'nmadr'
// console.log(title.textContent.trim());


// let atr1 = title.getAttribute('title')
// let atr12 = title.toggleAttribute('id')
// let atr2 = title.getAttribute('class')
// title.setAttribute('title', 'test atribut')

// console.log(title.hasAttribute('id'));
// title.removeAttribute('title')

const button = document.querySelector('#btn')
const button2 = document.querySelector('#btn2')
const text = document.querySelector('#title')
button && button.addEventListener('click', function () {
    text.style.color = 'red'
    button.style.display = 'none'
    button2.style.display = 'block'
})
button2 && button2.addEventListener('click', function () {
    text.style.color = 'black'
    button.style.display = 'block'
    button2.style.display = 'none'
})

// button && button.addEventListener('click', function () {
//     if (isRed) {
//         text.style.color = 'black'
//         isRed = false
//     } else {
//         text.style.color = 'red'
//         isRed = true
//     }
// })