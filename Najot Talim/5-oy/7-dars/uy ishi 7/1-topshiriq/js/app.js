document.getElementById("searchBtn").addEventListener("click", function () {
    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        alert("Iltimos, shahar nomini kiriting!");
        return;
    }
    const API_KEY = "5980f603df087bdf20cf673cf7d5cdc6";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=uz`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Shahar topilmadi yoki boshqa muammo yuz berdi!");
            }
            return response.json();
        })
        .then(data => {
            document.getElementById("result").innerHTML = `
                <p><strong>${data.name}</strong></p>
                <p>Havo harorati: ${data.main.temp}°C</p>
                <p>Havo holati: ${data.weather[0].description}</p>
            `;
        })
        .catch(error => {
            console.error("Xatolik yuz berdi:", error);
            document.getElementById("result").innerText = "Xatolik yuz berdi. Iltimos, qayta urinib ko'ring!";
        });
});