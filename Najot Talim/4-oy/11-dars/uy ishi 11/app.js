// 1-masala

// const students = [{ism: 'Nuriddin', yosh: 25, kurs: 3}, {ism: 'Anvar', yosh: 22, kurs: 2}, {
//     ism: 'Mirzohid', yosh: 20, kurs: 1
// }]
//
// function ageIncrease(studentsTable) {
//     return studentsTable.map(student => ({
//         ...student, yosh: student.yosh + 1
//     }))
// }
//
// const res = ageIncrease(students)
// console.log(res)

// 2-masala

// const cities = [
//     {nomi: "Toshkent", aholisi: 125545, mintaqa: 'Toshkent viloyati'},
//     {nomi: "Fargona", aholisi: 15545, mintaqa: 'Fargona viloyati'},
//     {nomi: "Buxoro", aholisi: 1255, mintaqa: 'Buxoro viloyati'}
// ]
//
// function maxPeople(maxCount) {
//     return maxCount.reduce((more, city) => {
//         if (city.aholisi > more.aholisi) {
//             more = city;
//         }
//         return more;
//     })
// }
//
// const res = maxPeople(cities)
// console.log(res)

// 3-masala

// const products = [
//     {nomi: 'Olma', narxi: 20},
//     {nomi: 'Nok', narxi: 60},
//     {nomi: 'Behi', narxi: 50},
//     {nomi: 'Anor', narxi: 40}
// ]
//
// function largePrice(prices) {
//     return prices.filter((price) => {
//         if (price.narxi > 50) {
//             return price;
//         }
//     })
// }
//
// const res = largePrice(products)
//
// console.log(res)

// 4-masala

// const books = [
//     {nomi: 'Sariq devni minib', muallifi: "Xudoyberdi To'xtaboyev", yili: 1964},
//     {nomi: 'Otgan kunlar', muallifi: "Abdulla Qodiriy", yili: 1926},
//     {nomi: 'Usta va Margarita', muallifi: "Mikhail Bulgakov", yili: 1967}
// ]

// function newBooks(newBook) {
//     return newBook.reduce((acc, cur) => {
//         if (acc.yili < cur.yili) {
//             acc = cur
//         }
//         return acc
//     })
// }
//
// const res = newBooks(books);
// console.log(res)

// 5-masala

// const xodimlar = [
//     {ism: "Ali", lavozim: "Dasturchi", ishYili: 7},
//     {ism: "Zebo", lavozim: "Dizayner", ishYili: 3},
//     {ism: "Bekzod", lavozim: "Loyiha menejeri", ishYili: 10},
//     {ism: "Nargiza", lavozim: "Hisobchi", ishYili: 2},
//     {ism: "Jasur", lavozim: "Texnik muhandis", ishYili: 6},
// ];
//
// function kopIshlaganXodimlar(xodimlarRoyxati) {
//     return xodimlarRoyxati.filter(xodim => xodim.ishYili > 5);
// }
//
// const res = kopIshlaganXodimlar(xodimlar);
//
// console.log(res);

// 6-masala

// const futbolchilar = [
//     {ism: "Lionel Messi", jamoa: "Inter Miami", gol: 43},
//     {ism: "Cristiano Ronaldo", jamoa: "Al-Nassr", gol: 50},
//     {ism: "Kylian Mbappe", jamoa: "PSG", gol: 41}
// ];
//
// function kopGol(futbolchilarRoyxati) {
//     return futbolchilarRoyxati.reduce((engKop, futbolchi) => {
//         if (futbolchi.gol > engKop.gol) {
//             engKop = futbolchi;
//         }
//         return engKop;
//     });
// }
//
// const res = kopGol(futbolchilar);
//
// console.log(res);

// 7-masala

// const menu = [
//     { nomi: "Shashlik", narxi: 20000 },
//     { nomi: "Lag'mon", narxi: 18000 },
//     { nomi: "Somsa", narxi: 12000 }
// ];
//
// function arzonTaom(menuRoyxati) {
//     return menuRoyxati.reduce((engArzon, taom) => {
//         if (taom.narxi < engArzon.narxi) {
//             engArzon = taom;
//         }
//         return engArzon;
//     });
// }
//
// const res = arzonTaom(menu);
//
// console.log(res);

// 8-masala

// const shaxslar = [
//     { ism: "Ali", yosh: 25, jinsi: "erkak" },
//     { ism: "Laylo", yosh: 22, jinsi: "ayol" },
//     { ism: "Bekzod", yosh: 30, jinsi: "erkak" }
// ];
//
// function erkaklar(shaxslarRoyxati) {
//     return shaxslarRoyxati.filter(shaxs => shaxs.jinsi === "erkak");
// }
//
// const res = erkaklar(shaxslar);
//
// console.log(res);

// 9-masala

// const talabalar = [
//     {ism: "Ali", ball: 75},
//     {ism: "Laylo", ball: 58},
//     {ism: "Bekzod", ball: 91}
// ];
//
// function yuqoriBall(talabalarRoyxati) {
//     return talabalarRoyxati.filter(talaba => talaba.ball > 60);
// }
//
// const res = yuqoriBall(talabalar);
//
// console.log(res);


// 10-masala

// const tadbirkorlar = [
//     {ism: "Ali", kompaniya: "Tech Solutions", daromad: 1200000},
//     {ism: "Nodira", kompaniya: "Green Energy", daromad: 700000},
//     {ism: "Jasur", kompaniya: "NextGen Tech", daromad: 1500000}
// ];
//
// function kopDaromad(tadbirkorlarRoyxati) {
//     return tadbirkorlarRoyxati.filter(tadbirkor => tadbirkor.daromad > 1000000);
// }
//
// const res = kopDaromad(tadbirkorlar);
//
// console.log(res);

// 11-masala

// const mashinalar = [
//     {brand: "Chevrolet", modeli: "Cobalt", narxi: 13000},
//     {brand: "BYD", modeli: "BYD Sogn Plus Chempion", narxi: 32000},
//     {brand: "Tesla", modeli: "Tesla Cybertruck", naxri: 18300000}
// ];
//
// function endQimmati(mashinalarRoyhati) {
//     return mashinalarRoyhati.filter(qimmat => qimmat.narxi < 20000);
// }
//
// const res = endQimmati(mashinalar);
//
// console.log(res);


// 12-masala

// const asarlar = [
//     { nomi: "Asar", muallif: "Muallif", yili: 1999 },
//     { nomi: "Asar", muallif: "Muallif", yili: 2005 },
//     { nomi: "Asar", muallif: "Muallif", yili: 2018 }
// ];
//
// function yangiAsarlar(asarlar) {
//     return asarlar.filter(asar => asar.yili > 2000);
// }
//
// const res = yangiAsarlar(asarlar);
// console.log(res);

// 13-masala

// let messages = [
//     {message: 'Salom', time: '2024-18-18T07:40:16.937Z', from: 'John'},
//     {message: 'Salom', time: '2024-07-18T07:40:16.937Z', from: 'Doe'},
//     {message: 'Salom', time: '2024-11-18T07:40:16.937Z', from: 'Alex'},
// ]
//
// function lastSevenDays(arg) {
//     let today = new Date();
//
//     return arg.filter(value =>{
//         let msgTime = new Date(value.time);
//         return Math.abs(today.getDate() - msgTime.getDate()) <= 7;
//     })
// }
//
// console.log(lastSevenDays(messages));

// 14-masala

// const turlar = [
//     { nomi: "Birinchi tur", narxi: 100, davomiyligi: 2 },
//     { nomi: "Ikkinchi tur", narxi: 300, davomiyligi: 5 },
//     { nomi: "Uchinchi tur", narxi: 150, davomiyligi: 1 }
// ];
//
// function turDavomiyligi(turlar) {
//     return turlar.filter(tur => tur.davomiyligi > 3);
// }
//
// const res = turDavomiyligi(turlar);
// console.log(res);


// 15-masala

// const filmalar = [
//     { nomi: "Film 1", janrlari: ["Drama"], sana: "2023-05-12" },
//     { nomi: "Film 2", janrlari: ["Action"], sana: "2022-08-19" },
//     { nomi: "Film 3", janrlari: ["Drama"], sana: "2021-11-10" }
// ]
//
// function janrniTopish(filmlar) {
//     return filmlar.filter(film => film.janrlari == 'Drama');
// }
//
// const res = janrniTopish(filmalar);
// console.log(res)
//

// 16-masala

// const supermarketlar = [
//     {nomi: "Supermarket 1", manzili: "Manzil 1", mahsulotlarSoni: 150},
//     {nomi: "Supermarket 2", manzili: "Manzil 2", mahsulotlarSoni: 200},
//     {nomi: "Supermarket 3", manzili: "Manzil 3", mahsulotlarSoni: 120}
// ];
//
// function engKop(supermarketlar) {
//     return supermarketlar.reduce((maxMarket, indexMarket) => {
//         if (indexMarket.mahsulotlarSoni > maxMarket.mahsulotlarSoni) {
//             maxMarket = indexMarket
//         }
//         return maxMarket;
//     });
// }
//
// const res = engKop(supermarketlar);
// console.log(res);


// 17-masala

// const oqituvchilar = [
//     {ismi: "Oqituvchi 1", fan: 'Fan 1', tajribasi: 15},
//     {ismi: "Oqituvchi 2", fan: 'Fan 2', tajribasi: 9},
//     {ismi: "Oqituvchi 3", fan: 'Fan 3', tajribasi: 22}
// ]
//
// function engKop(oqituvchilar) {
//     return oqituvchilar.filter(oqituvchi => {
//         if (oqituvchi.tajribasi > 10) {
//             return oqituvchi
//         }
//     })
// }
//
// const res = engKop(oqituvchilar)
// console.log(res)


// 18-masla

// const sayyoralar = [
//     {nomi: "Merkuriy", kattaligi: 4879, vaqti: 88},
//     {nomi: "Venera", kattaligi: 12104, vaqti: 225},
//     {nomi: "Yer", kattaligi: 12742, vaqti: 365}
// ];
//
// function engKop(sayyoralar) {
//     return sayyoralar.filter(sayyora => sayyora.vaqti > 100);
// }
//
// const res = engKop(sayyoralar);
// console.log(res);


// 19-masala

// const mashinalar = [
//     {modeli: "Chevrolet", turi: "Shina almashtirish", vaqti: 1},
//     {modeli: "BYD", turi: "Kalotka Almashtirish", vaqti: 8},
//     {modeli: "Tesla", turi: "Chexol Almashtirish", vaqti: 5}
// ];
//
// function engKop(mashinalar) {
//     return mashinalar.filter(mashina => {
//         if (mashina.vaqti > 3) {
//             return mashina
//         }
//     })
// }
//
// const res = engKop(mashinalar);
// console.log(res)

// 20-masala

// const smartfonlar = [
//     {nomi: "Samsung", ishlabChiqaruvchi: "Ishlab chiqaruvchi 1", xususiyatlari: '5G'},
//     {nomi: "Iphone", ishlabChiqaruvchi: "Ishlab chiqaruvchi 2", xususiyatlari: '4G'},
//     {nomi: "Redmi", ishlabChiqaruvchi: "Ishlab chiqaruvchi 3 ", xususiyatlari: "4G"}
// ];
//
// function zamonaviy(smartfonlar) {
//     return smartfonlar.filter(smartfon => smartfon.xususiyatlari == '5G')
// }
//
// const res = zamonaviy(smartfonlar);
// console.log(res)