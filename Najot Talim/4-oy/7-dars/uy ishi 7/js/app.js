// 1-masla

// function sumArr(arr) {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         sum += arr[i];
//     }
//     return sum;
// }
//
// let res = sumArr([1, 2, 3, 4, 5]);
//
// console.log(res)

// 2-masala
// function maxArr(arr) {
//     let min = 0;
//     arr.sort((a, b) => a - b);
//     min = arr.shift()
//
//     return min;
// }
//
// let res = maxArr([54, 80, 5, 544, 8, 55, 44]);
//
// console.log(res)


// 3-masala

// function maxArr(arr) {
//     let max = 0;
//     arr.sort((a, b) => a - b);
//     max = arr.pop()
//
//     return max;
// }
//
// let res = maxArr([54, 80, 5, 544, 8, 55, 44]);
//
// console.log(res)

// 4-masala

// function arrays(arr1) {
//     for (let i = 0; i < arr1.length; i++) {
//         if (i % 2 != 0) {
//             res.push(arr1[i]);
//         }
//     }
// }
//
// let res = [];
// arrays([1, 2, 3, 4, 5]);
//
// console.log(res);


// 5-masala

// function arrays(arr1) {
//     for (let i = 0; i < arr1.length; i++) {
//         if (i % 2 == 0) {
//             res.push(arr1[i]);
//         }
//     }
// }
//
// let res = [];
// arrays([1, 2, 3, 4, 5]);
//
// console.log(res);

// 6-masala

// function array(arr) {
//     let sum = 0;
//     let count = 0;
//
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > 0) {
//             sum += arr[i];
//             count++;
//         }
//     }
//
//     return count > 0 ? sum / count : 0;
// }
//
// let num = [1, -2, 3, 4, -5, 6];
// console.log(array(num));
// //
//


// 7-masala

// function array(arr) {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] < 0)
//             sum += arr[i];
//     }
//     return sum
// }
//
// let num = [1, -2, 3, -4, 5];
// console.log(array(num));


// 8-masala

// function array(arr) {
//     arr.sort((a, b) => a - b)
//     return arr
// }
//
// let numbers = array([5, 56, 23, 54]);
// console.log(numbers);


// 9-masala

// function array(arr) {
//     let min = 0;
//     let max = 0;
//     arr.sort((a, b) => a - b)
//     max = arr.pop()
//     min = arr.shift()
//     return [min, max];
//
// }
//
// let numbers = array([5, 56, 23, 54]);
// console.log(numbers);


// 10-masala


// function array(arr) {
//     arr.sort((a, b) => b - a)
//     return arr
// }
//
// let numbers = array([5, 56, 23, 54]);
// console.log(numbers);

// 11-masala

// function array(arr) {
//     for (let i = 0; i < arr.length; i++) {
//         arr[i] = arr[i] ** 2
//     }
//     return arr
//
// }
//
// let num = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// console.log(array(num));

// 12-masala

// function array(arr) {
//     let counter = 0;
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 5 === 0)
//             counter++;
//     }
//     return counter;
// }
//
// let num = [1, 5, 6, 3, 656, 234, 66, 7, 6, 8, 9, 10, 55]
// console.log(array(num));

// 13-masala

// function array(arr) {
//     let kopaytma = 1;
//     for (let i = 0; i < arr.length; i++) {
//         kopaytma *= arr[i];
//     }
//     return kopaytma;
// }
//
// let num = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// console.log(array(num));


// 14-masala
// function array(arr) {
//     let musbat = []
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > 0)
//             musbat.push(arr[i])
//     }
//     return musbat;
// }
//
// let num = [2, -2, 3, -4, 44, 5];
// console.log(array(num));

// 15-masala

function array(arr) {
    for (let i = 0; i < arr.length; i++) {
        arr[i] += i
    }
    return arr
}

let num = [1, 22, 34, 24, 15]
console.log(array(num))
