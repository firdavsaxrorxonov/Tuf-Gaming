
const formRegister = document.querySelector('#formRegister')
const username = document.querySelector('#username')
const email = document.querySelector('#email')
const password = document.querySelector('#password')
const confirmPassword = document.querySelector('#confirmPassword')
const button = document.querySelector('#button')


function validateRegister() {

    if (username.value.trim().length < 3) {
        alert('Foydalanuvchi nomi 3ta harftdan kam bolmasligi kerak!')
        username.focus();
        return false;
    }

    if (!email.value.includes('@') || !email.value.includes('gmail') || !email.value.includes('.com')) {
        alert('Email manzili noto‘g‘ri! Iltimos, to‘g‘ri email kiriting.');
        email.focus();
        return false;
    }

    if (password.value.trim().length < 3) {
        alert('Parol 3ta belgidan kam bolmasligi kerak va raqam qatnashsihi kerak!');
        password.focus();
        return false;
    }

    if (confirmPassword.value != password.value) {
        alert('Parol mos kelmadi!')
        confirmPassword.focus();
        return false;
    }

    return true
}

async function sendUserData(user) {
    try {
        const response = await fetch('https://auth-rg69.onrender.com/api/auth/signup', {
            method: "POST",
            headers: {
                'Content-type': "application/json"
            },
            body: JSON.stringify(user)
        })
        const data = await response.json();
        if (data.message == "Failed! Username is already in use!" || data.message == "Failed! Email is already in use!") {
            alert(data.message)
            return
        }
        if(data.message== "User registered successfully!") {
            window.location.href = '/pages/login.html'
            formRegister.reset()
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
        email: email.value,
        password: password.value
    }

    sendUserData(user)

})
