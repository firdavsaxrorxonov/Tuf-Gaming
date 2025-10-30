// 1-masala

// let increase = [1, 2, 3, 4, 5];
// increase.forEach(function (element) {
//     console.log(element * 2);
// });

// 2-masala

// let evenNumber = [1, 2, 3, 4, 5];
// evenNumber.forEach(element => {
//     if (element % 2 === 0) {
//         console.log(element * 3);
//     }
// })

// 3-masala

// let score = [50, 40, 80, 70, 10]
// score.forEach(element => {
//     if (element >= 50) {
//         console.log(`${element} ball bilan o'tdi`)
//     } else {
//         console.log(`${element} ball olgani sababli o'taolmadi`)
//     }
// })

// 4-masala
// let isPostive = [50, -40, 80, -70, 10]
// isPostive.forEach(element => {
//     if (element > 0) {
//         console.log('musbat')
//     } else {
//         console.log('manfiy')
//     }
// })

// 5-masala

// let bookName = ['Biologiya', 'Adabiyot', 'Tarix', 'Kimyo']
// bookName.forEach(book => {
//     console.log(book, book.length)
// })

// 6-masala

// let addition = [1, 2, 3, 54, 77, 7]
// let res = addition.map(element => {
//     return element + 5
// })
//
// console.log(res)

// 7-masala

// let square = [1, 2, 3, 4, 5];
// let res = square.map(element => {
//     return element ** 2;
// });
// console.log(res);

// 8-masala

// let names = ['anvar', 'asad', 'sulton', 'bekzod']
// let res = names.map(name => {
//     return name.charAt(0).toUpperCase() + name.slice(1)
// })
//
// console.log(res)

// 9-masala

// let texts = ['kelmoq', 'ishlamoq', 'ketmoq'];
// let res = texts.map(text => text.length);
//
// console.log(res);

// 10-masala

// let prices = [3, 6, 5, 75, 435, 35, 57, 87]
// let res = prices.map(price => {
//     return price + (price * 0.2)
// })
//
// console.log(res)

// 11-masala

// let isPositive = [-8, -0, 0, 8, 89, -67]
// let res = isPositive.some(element => {
//    return element > 0
// })
//
// console.log(res)

// 12-masala

// let passedExam = [12, 56, 78, 23, 67, 7]
// let res = passedExam.some(element => {
//     return element > 50
// })
//
// console.log(res)

// 13-masala

// let prices = [12, 43456, 576, 34, 67, 12, 97]
// let res = prices.some(price => {
//     return price > 100
// })
//
// console.log(res)

// 14-masala

// let isEven = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// let res = isEven.some(element => {
//     return element % 2 === 0
// })
//
// console.log(res)

// 15-masala
// let season = ['yoz', 'bahor', 'kuz', 'qish']
// let res = season.some(element => {
//     return element === 'kuz'
// })
//
// console.log(res)

// 16-masala

// let isEven = [1, 2, 43, 4, -8]
//
// let res = isEven.every(element => {
//     return element > 0
// })
// console.log(res)

// 17-masala

// let score = [50, 120, 30, 12]
//
// let res = score.every(element => {
//     return element > 50
// })
// console.log(res)

// 18-masala
// let prices = [12, 3, 45, 56, 67]
// let res = prices.every(price => {
//     return price < 100
// })
//
// console.log(res)

// 19-masala

// let isEven = [12, 3, 45, 56, 67]
// let res = isEven.every(element => {
//     return element % 2 === 0
// })
//
// console.log(res)


// 20-masala

// let names = ['Anvar', 'Alyor', 'Asad', 'Asilbek', 'Asror']
// let res = names.every(name => {
//     return name[0] === 'A'
// })
//
// console.log(res)

// 21-masala

// let largeNumber = [12, 34, 65, 123, 567, 23,]
// let res = largeNumber.find(element => {
//     return element > 100
// })
//
// console.log(res)

// 22-masala

// let score = [12, 4, 56, 33, 5]
// let res = score.find(element => {
//     return element > 50
// })
//
// console.log(res)

// 23-masala

// let prices = [1, 2, 4, 543, 12, 5465]
// let res = prices.findIndex(price => {
//     return price > 200
// })
//
// console.log(res)

// 24-masala
// let negative = [-1, 2 - 1, 2, 355]
// let res = negative.find(element => {
//     return element < 0
// })
//
// console.log(res)

// 25-masala

// let season = ['bahor', 'yoz', 'kuz', 'qish']
// season.find((element, index) => {
//     if (element === 'yoz') {
//         console.log(element, index)
//     }
// })

// 26-masala

// let negative = [1, -2, 3, -4, 5, -6]
// let res = negative.filter(element => {
//     return element < 0
// })
//
// console.log(res)


// 27-masala

// let score = [54, 5, 23, 67, 9, 0, 12, 34, 56]
// let res = score.filter(element => {
//     return element >= 50
// })
//
// console.log(res)

// 28-masala

// let prices = [54, 5, 23, 670, 9, 110, 120, 34, 56]
// let res = prices.filter(price => {
//     return price < 100
// })
// console.log(res)

// 29-masala

// let oddNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// let res = oddNumbers.filter(element => {
//     return element % 2 != 0
// })
// console.log(res)

// 30-masala

// let names = ['Anvar', 'Odil', 'Munisa', 'Parizoda', 'Alisher']
// let res = names.filter(name => {
//     return name[0] === 'A'
// })
// console.log(res)