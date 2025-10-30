// https://jsonplaceholder.typicode.com/posts
const wrapper = document.getElementById('wrapper')

function createCard(data) {
    return `
        <div class="card">
            <h3>${data.id}</h3>
            <p>${data.title}</p>
            <p>${data.body}</p>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', function () {
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "GET"
    })
        .then(response => {
            console.log(response);
            if (response.status == 200) {
                return response.json()
            }
        })
        .then(data => {
            data.length > 0 && data.forEach(value => {
                let card = createCard(value);
                wrapper.innerHTML += card
            })

        })
        .catch(error => {
            console.log(error);

        })
})