const imgContainer = document.querySelector('#forImg')
const button = document.querySelector('#btn')

let url = 'https://picsum.photos/400/300'

function createImage(data) {
    return `
            <img src="${data}" alt="" width="200px" height="200px">
    `
}

button && button.addEventListener('click', function () {

    button.textContent = 'Yuklanmoqda...';

    fetch(url, {
        method: "GET"
    })

        .then(response => {
            if (response.status === 200) {
                return response.url;
            }
        })

        .then(data => {
                let element = createImage(data)
                imgContainer.innerHTML = element
        })

        .catch(error => {
            console.log(error)
            console.log('hatolik yuz berdi');

        })

        .finally(() => {
            button.textContent = 'Tasodifiy rasm olish'
        });
})
