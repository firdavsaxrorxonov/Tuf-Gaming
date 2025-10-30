document.getElementById("convertBtn").addEventListener("click", () => {
    const amount = document.getElementById("amount").value;

    if (!amount || amount <= 0) {
        document.getElementById("result").innerText = "to'g'ri miqdor kiriting.";
        return;
    }
    const url = `https://api.exchangerate.host/convert?from=USD&to=UZS&amount=${amount}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.result) {
                const convertedAmount = data.result;
                document.getElementById("result").innerText =
                    `${amount} USD = ${convertedAmount} UZS`;
            } else {
                document.getElementById("result").innerText = "Xatolik yuz berdi. qayta urinib ko'ring.";
            }
        })
        .catch(error => {
            document.getElementById("result").innerText = "Xatolik yuz berdi.";
        });
});