const table = document.querySelector('#table');

function createTable(data) {
    return `
    <li class="name">${data.name}</li>
    <p class="email hidden">${data.email}</p>
    `;
}

document.addEventListener('DOMContentLoaded', function () {
    fetch('https://jsonplaceholder.typicode.com/users', {
        method: "GET"
    })
        .then(response => {
            if (response.status === 200) {
                return response.json();
            } else {
                throw new Error("Ma'lumotni olishda xatolik yuz berdi");
            }
        })
        .then(data => {
            data.forEach(user => {
                let element = createTable(user);
                table.innerHTML += element;
            });
            const names = document.querySelectorAll('.name');
            names.forEach((name, index) => {
                name.addEventListener('click', function () {
                    const emails = document.querySelectorAll('.email');
                    emails[index].classList.toggle('hidden');
                });
            });
        })
        .catch(error => {
            console.error(error);
            alert('Xatolik yuz berdi!');
        });
});
