const wrapper = document.querySelector('.wrapper')


function createCard(data) {
    return `
    <div class="card">
       <h3>${data.id}</h3>
       <p>${data.name}</p>
       <p>${data.username}</p>
       <p>${data.email}</p>
       <p>${data.phone}</p>
       <p>${data.website}</p>
    </div>
    `
}
document.addEventListener('DOMContentLoaded', function () {
    fetch('https://jsonplaceholder.typicode.com/users', {
        method: "GET"
    })
        .then(response => {
            if (response.status == 200) {
                return response.json()
            }
        })
        .then(data => {
            data.forEach(data => {
                let card = createCard(data)
                wrapper.innerHTML += card
            });


        })
        .catch(error => {
            console.log('error');

        })

})