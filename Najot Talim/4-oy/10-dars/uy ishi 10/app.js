// 1-masala

// function squareNumbers(arr) {
//     return arr.map(number => number ** 2);
// }
//
// console.log(squareNumbers([5, 5, 7, 82, 1, 4, 76]));

// 2-masala

// function increase(arr) {
//     return arr.map(number => number * 2)
// }
//
// let nums = [1, 6, 8, 23, 78, 2, 4]
// let res = increase(nums)
// console.log(res)

// 3-masala

// function bigNumber(arr) {
//     return arr.filter(number => number > 10)
// }
//
// console.log(bigNumber([1, 4, 71, 7, 8, 8, 45]));

// 4-masala
// function bigNumbers(arr) {
//     return arr.every(number => number > 5);
// }
//
// console.log(bigNumbers([6, 7, 6, 7, 8,]));

// 5-masala

// function negative(arr) {
//     return arr.some(number => number < 0) ? 'manfiy son bor' : 'manfiy son yoq';
// }
//
// console.log(negative([1, 2, -3, 8, 6]));

// 6-masala

// function positive(arr) {
//     return arr.find(element => element > 0)
// }
//
// console.log(positive([-1, -2, 3, -4, 5, 6, 7]))

// 7-masala

// function couple(arr) {
//     return arr.filter(element => element % 2 === 0)
// }
//
// console.log(couple([1, 2, 3, 4, 5]))

// 8-masala

// function oddNums(arr) {
//     return arr.filter(element => element % 2 === 0)
// }
//
// let res = oddNums([1, 2, 3, 4, 5, 6, 7])
// console.log(res)

// 9-masala
// function divisible(arr) {
//     return arr.every(element => element % 3 === 0)
// }
//
// console.log(divisible([1, 2, 3, 4, 5]))

// 10-masala

// function positive(arr) {
//     return arr.every(element => element > 0)
// }
//
// console.log(positive([10, 20, 30, 40]));


// 11-masala
// function equal(arr) {
//     return arr.some(element => element === 15)
// }
//
// console.log(equal([1, 3, 4, 15, 23, 56, 7, 8, 126, 5]))

// 12-masala

// function smallPositiveNumber(arr) {
//     let positiveNumbers = arr.filter(num => num > 0);
//     if (positiveNumbers.length > 0) {
//         return Math.min(...positiveNumbers);
//     }
// }
//
// console.log(smallPositiveNumber([-1, 2, 4, 56, 8, 4, 2, -1]))

// 13-masala

// function addNum(arr) {
//     return arr.map(element => element + 5)
// }
//
// let res = addNum([1, 2, 3, 4, 5, 6])
// console.log(res)

// 14-masala

// function bigNumbers(arr) {
//     return arr.filter(element => element >= 5)
// }
//
// console.log(bigNumbers([5, 4, 3, 5, 7, 28,9]));

// 15-masala

// function largeNumIndex(arr) {
//
//     let large = Math.max(...arr);
//     return arr.indexOf(large);
// }
//
// console.log(largeNumIndex([7, 5, 7, 32, 8, 9, 3]));

// 16-masala
// function equal(arr) {
//     return arr.some(element => element === 10)
// }
//
// console.log(equal([1, 2, 3, 4, 5, 6]));

// 17-masala

// function smallestNumbers(arr) {
//     return arr.some(element => element < 0)
// }
//
// console.log(smallestNumbers([10, 46, 23, -1, 5]));

// 18-masala
// function positive(arr) {
//     return arr.filter(element => element > 0)
// }
//
// let res = positive([1, -2, 4, 5, -5, 77, 8, -8])
// console.log(res)

// 19-masala


// function increasing(arr) {
//     return arr.map(element => element ** 2)
// }
//
// console.log(increasing([1, 2, 3]))

// 20-masala
//
// function negatives(arr) {
//     return arr.every(element => element < 0)
// }
//
// console.log(negatives([0, 2, 3]));

// 21-masala

// const myObj = {
//     a: 10,
//     b: 20,
//     c: 30
// };
//
// function values(obj) {
//     let sum = 0;
//     for (let key in obj) {
//         if (obj.hasOwnProperty(key)) {
//             sum += obj[key];
//         }
//     }
//     return sum;
// }
//
// console.log(values(myObj));

// 22-masala

// function invertObject(obj) {
//     let newObj = {};
//     for (let key in obj) {
//         if (obj.hasOwnProperty(key)) {
//             newObj[obj[key]] = key;
//         }
//     }
//     return newObj;
// }
//
// const myObj = {
//     a: 10,
//     b: 20,
//     c: 30
// };
//
// console.log(invertObject(myObj));

// 24-masala


// function objKeys(obj) {
//     return Object.keys(obj);
// }
//
// const myObj = {
//     a: 10,
//     b: 20,
//     c: 30
// };
//
// console.log(objKeys(myObj));

// 25-masala

// function values(obj) {
//     return Object.values(obj);
// }
//
// const myObj = {
//     a: 10,
//     b: 20,
//     c: 30
// };
//
// console.log(values(myObj));

// 26-masala

// function key(obj, key) {
//     return obj.hasOwnProperty(key);
// }
//
// const myObj = {
//     a: 10,
//     b: 20,
//     c: 30
// };
//
// console.log(key(myObj, 'b'));

// 27-masala


// function value(obj) {
//     for (let key in obj) {
//         if (obj.hasOwnProperty(key)) {
//             obj[key] *= 2;
//         }
//     }
//     return obj;
// }
//
// const myObj = {
//     a: 10,
//     b: 20,
//     c: 30
// };
//
// console.log(value(myObj));

// 30-masala

// function negative(obj) {
//     for (let key in obj) {
//         if (obj.hasOwnProperty(key) && obj[key] < 0) {
//             return true;
//         }
//     }
//     return false;
// }
//
// const myObj = {
//     a: 10,
//     b: -5,
//     c: 30
// };
//
// console.log(negative(myObj));
//


