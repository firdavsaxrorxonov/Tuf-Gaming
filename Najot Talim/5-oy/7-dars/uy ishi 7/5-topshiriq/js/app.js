document.getElementById("getFactBtn").addEventListener("click", () => {
    const birthdate = document.getElementById("birthdate").value;

    if (!birthdate) {
        document.getElementById("factResult").innerText = "Tug‘ilgan kuningizni kiriting!";
        return;
    }
    const date = new Date(birthdate);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const url = `http://numbersapi.com/${month}/${day}/date`;
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("API dan ma'lumot olishda xatolik yuz berdi!");
            }
            return response.text();
        })
        .then(fact => {
            document.getElementById("factResult").innerText = fact;
        })
        .catch(error => {
            document.getElementById("factResult").innerText = "Xatolik yuz berdi: " + error.message;
        });
});