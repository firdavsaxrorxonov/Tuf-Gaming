
const loginRegister = document.querySelector('#loginRegister')
const username = document.querySelector('#username')
const password = document.querySelector('#password')
const button = document.querySelector('#button')


function validateRegister() {

    if (username.value.trim().length < 3) {
        alert('Foydalanuvchi nomi 3ta harftdan kam bolmasligi kerak!')
        username.focus();
        return false;
    }

    if (password.value.trim().length < 3) {
        alert('Parol 3ta belgidan kam bolmasligi kerak va raqam qatnashsihi kerak!');
        password.focus();
        return false;
    }

    return true
}

async function sendUserData(user) {
    try {
        const response = await fetch('https://auth-rg69.onrender.com/api/auth/signin', {
            method: "POST",
            headers: {
                'Content-type': "application/json"
            },
            body: JSON.stringify(user)
        })
        const data = await response.json();
        if (data.message == "User Not found." || data.message == "Invalid Password!"
        ) {
            alert(data.message)
            return
        }
        if (data.id && data.accessToken) {
            localStorage.setItem('user', JSON.stringify(data))
            localStorage.setItem('token', data.accessToken)
            window.location.href = '/index.html'

        }

    } catch (error) {
        console.log(error);

    }
}


button && button.addEventListener('click', function () {
    const isValid = validateRegister()
    if (!isValid) {
        return
    }
    const user = {
        username: username.value,
        password: password.value
    }

    sendUserData(user)

})
