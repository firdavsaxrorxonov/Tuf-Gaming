// foreach

// let arr = [5, 6];
//
// let sum = 0;
// arr.forEach(function (value) {
//     if (value % 2 != 0) {
//         sum += value;
//     }
// })
// console.log(sum);

//map

// let arr = [1, 2, 3, 4, 5];
//
// let res = arr.map(index => {
//     if (index % 2 != 0) {
//         return index ** 3;
//     } else if (index % 2 === 0) {
//         return index ** 2
//     }
//
// })
// console.log(res)

// let fruits = ['olma', 'anjir', 'nok', 'mandarin', 'apelsin', 'banan']
//
// let res = fruits.map(function (fruit) {
//     return fruit[0]
// })
//
// console.log(res)

//filter

// let arr = [1, 5, 45, 6, 2, 7, 3, 7, 8, 9, 10, 11, 12];
//
// let res = arr.filter(function (value) {
//     return value % 2 === 0;
// })
// console.log(res)

// let arr = [1, 343, 5, 3, 6, 8, 9, 1,]
//
// let res = arr.filter((value, index) => {
//     return value % 3 == 0 && index % 2 === 0
// })
//
// console.log(res)
// find

// let arr = [1, 10, 3, 5, 6, 7, 8]
//
// let res = arr.find(value => {
//     return value % 5 === 0
// })
//
// console.log(res)

//findIndex

// let arr = [1, 10, 10, 3, 5, 6, 7, 8]
//
// let res = arr.findIndex(value => {
//     return value % 5 === 0
// })
//
// console.log(res)

//every

// let arr = [1, 2, -34, 5, 6, 7, 8]
//
// let isPositive = arr.every(function (value) {
//     return value > 0
// })
//
// console.log(isPositive)

//some

// let arr = [1, 2, -34, 5, 6, 7, 8]
//
// let isEven = arr.some(function (value) {
//     return value % 2 === 0
// })
//
// console.log(isEven)


// let arr = [2, 3, 5, 8, 10, 12, 13]
//
// let res = arr.map(value => {
//     if (value % 2 === 0) {
//         return value + 2
//     } else {
//         return value - 1
//     }
// })
//
// console.log(res)


// let fruits = ['Odil', 'Anvar', 'Komil', 'Akrom']
//
// let res = fruits.filter(function (fruit) {
//     return fruit[0] === 'A' && fruit[0] > 5
// })
//
// console.log(res)