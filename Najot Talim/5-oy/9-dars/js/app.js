// https://auth-rg69.onrender.com/api/auth/signup
const username = document.querySelector('#username')
const email = document.querySelector('#email')
const password = document.querySelector('#password')
const button = document.querySelector('#btn')
const wrapper = document.querySelector('.wrapper')
let url = 'https://auth-rg69.onrender.com/api/auth/signup'
let options = { method: "POST" }

function createUser() {
    return `
      <p>${data.username}</p>
      <p>${data.email}</p>
      <p>${data.password}</p>
      `
}

button && button.addEventListener('click', function () {
    fetch(url, options)

        .then(response => {
            if (response.status == 200) {
                return response.json()
            }
        })
        .then(data => {
            data.forEach(user => {
                let el = createUser(user)
                wrapper.innerHTML += el
            });
        })
        .catch(error)
})