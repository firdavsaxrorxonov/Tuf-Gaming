const cityInput = document.querySelector('#cityInput');
const getWeatherBtn = document.querySelector('#getWeatherBtn');
const weatherResult = document.querySelector('#weatherResult');

const url = '51b1fbe309f9a5adfa45f8106a6e6c10';
getWeatherBtn.addEventListener('click', function () {
    const city = cityInput.value.trim();

    if (!city) {
        weatherResult.innerHTML = '<p class="error">Iltimos, shahar nomini kiriting!</p>';
        return;
    }

    getWeatherBtn.textContent = 'Yuklanmoqda...';

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${url}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Shahar topilmadi');
            }
            return response.json();
        })
        .then(data => {
            const temperature = data.main.temp;
            const weatherCondition = data.weather[0].description;

            weatherResult.innerHTML = `
                <p>Shahar: <strong>${data.name}</strong></p>
                <p>Harorat: <strong>${temperature}°C</strong></p>
                <p>Ob-havo holati: <strong>${weatherCondition}</strong></p>
            `;
        })
        .catch(error => {
            weatherResult.innerHTML = `<p class="error">Shahar topilmadi. Iltimos, boshqa shahar nomini kiriting.</p>`;
        })
        .finally(() => {
            getWeatherBtn.textContent = 'Ma\'lumot olish';
        });
});