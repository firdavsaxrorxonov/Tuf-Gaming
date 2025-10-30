const fon = document.querySelector('#bg')
const textColors = document.querySelector('#color')


function bgColoring() {
    let fonColor = fon.value
    document.body.style.background = fonColor
}

fon.addEventListener('input', bgColoring);


function textColoring() {
    let textColor = textColors.value
    document.body.style.color = textColor
}

textColors.addEventListener('input', textColoring);