
const button = document.querySelector('#btn')
const iqtibos = document.querySelector('#iqtibos')

const iqtiboslar = [
    "Hayot – bu imkoniyatlar bilan to‘la bir sarguzasht.",
    "Haqiqiy kuch, o'zini anglashda yotadi.",
    "Barcha orzular haqiqat bo‘lishi mumkin, agar ularga ishonishsa.",
    "Xatolar – o‘sishning bir qismi.",
    "Erishilgan maqsadlar bizni yanada ulkan maqsadlarga olib boradi."
]

button.addEventListener('click', function () {
    const randomIqtibos = Math.floor(Math.random() * iqtiboslar.length)
    iqtibos.textContent = iqtiboslar[randomIqtibos]
})
