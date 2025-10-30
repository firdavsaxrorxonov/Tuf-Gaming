document.getElementById("generateFact").addEventListener("click", () => {
    fetch("http://numbersapi.com/random/trivia")
        .then(response => response.text())
        .then(fact => {
            document.getElementById("fact").innerText = fact;
        })
        .catch(error => {
            document.getElementById("fact").innerText = "Faktni yuklashda xatolik yuz berdi!";
        });
});