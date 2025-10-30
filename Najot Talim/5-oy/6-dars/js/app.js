const userName = document.querySelector('#name');
const userAge = document.querySelector('#age');
const saveButton = document.querySelector('.btn');
const cardBox = document.querySelector('.cards');
const form = document.querySelector('#form');

function doesExits(str) {
    for (const element of str) {
        if (Number(str)) {
            return false
        }
    }

    return true;
}

function validate(userName, userAge) {

}


function createCard(data) {
    return `
    <div class="card">
    <h3>${data.name}</h3>
    <h3>${data.name}</h3>
</div>`
}


saveButton.addEventListener('click', function () {
    // const isValid = validate(userName, userAge);
    // if (isValid) {
    //     return
    // }

    let user = {
        id: Date.now(), name: userName.value, age: userAge.value,
    }
    let card = createCard(user);
    cardBox.innerHTML += card
    form.reset()

});