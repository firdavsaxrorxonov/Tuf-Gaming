document.getElementById("fetchImage").addEventListener("click", () => {
    const imageContainer = document.getElementById("imageContainer");
    imageContainer.innerHTML = "<p>Yuklanmoqda...</p>";

    fetch('https://picsum.photos/800/600')
        .then(response => {
            if (!response.ok) {
                throw new Error("Rasmni yuklashda xatolik yuz berdi");
            }
            return response.blob();
        })
        .then(imageBlob => {
            const imageObjectUrl = URL.createObjectURL(imageBlob);
            const img = document.createElement("img");
            img.src = imageObjectUrl;

            imageContainer.innerHTML = "";
            imageContainer.appendChild(img);
        })
        .catch(error => {
            imageContainer.innerHTML = `<p>Xatolik yuz berdi. Qayta urinib ko'ring! (${error.message})</p>`;
        });
});
