// https://fakestoreapi.com/products

const box = document.querySelector('.box-container');
const url = 'https://fakestoreapi.com/products'
const options = {
    method: "GET"
}

function createCard(data) {
    return `  <div>
                        <img style="width: 274px; height: 292px;" src="${data.image}" alt="" width="274" height="292">
                        <div style="height: 150px; max-height: 150px" class="bg-white px-4 pt-4 pb-7 max-w-[274px] max-h-[150px] h-[150px]">
                            <h3 class="text-xs font-semibold text-headingColor-0">${data.title}</h3>
                            <p class="text-[10px] mt-1.5 text-[#898989]">${data.category}</p>
                            <h3 class="font-semibold text-lg mt-4">${data.price}</h3>
                        </div>
                    </div>`
}

document.addEventListener('DOMContentLoaded', function () {
    fetch(url, options)
        .then(response => {
            if (response.status == 200) {
                return response.json()
            }
        })
        .then(data => {
            data.forEach(product => {
               word.textContent = data.title
            });
        })
        .catch(error => {
            console.log("Hatolik yuz beri!");
        })
})