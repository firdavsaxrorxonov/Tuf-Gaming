// function toStringNumber(num){
//     let str = String(num);
//     for (const iterator of str){
//         console.log(iterator)
//     }
// }
//
// toStringNumber(123)

// function boluvchi(num) {
//     for (let i = 1; i <= num; i++) {
//         if (num % i == 0) {
//             console.log(i)
//         }
//     }
// }
//
// let res = boluvchi(50)
// console.log(res)


// function tubSon(num) {
//     let counter = 0;
//     for (let i = 1; i <= num; i++) {
//         if (num % i == 0) {
//             counter++
//         }
//     }
//     if (counter == 2) {
//         return 'tub son'
//     } else {
//         return 'tub son emas'
//     }
//
// }
//
// console.log(tubSon(19));


// function createMaxElement(num) {
//     let str = String(num);
//     let arr = str.split('').sort(function (a, b) {
//         return b - a;
//
//     })
//     return Number(arr.join(''));
// }
//
// console.log(createMaxElement(15545646));


//Array -> massivlar

// let arr = ['salom', 'olma', 5, true, 'xayr']
//
// arr[1] = 'banan';
// // console.log(arr)
//
//
// arr.push('odil'); //oxiriga element qoshadi
// arr.pop(); //ociridan bitta element ochiradi
//
// arr.unshift('hello'); //boshiga element qoshadi
// arr.shift(); //boshidan element ochiradi
// console.log(arr)

// let arr = [3, 1, 8, 10, 12]
// let sum = 0;
// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i])
//     sum += arr[i]
//
// }
//
// console.log(sum)


// let arr = [3, 1, 8, 10, 12, 9, 15]
// let counter = 0;
//
// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i])
//     if (arr[i] % 2 != 0) {
//         counter++
//     }
// }

// console.log(counter)

// let arr = [3, 1, 8, 10, 12, 9, 15]
// let res = [];
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 3 == 0) {
//         res.push(arr[i])
//     }
// }
//
// console.log(res)


// let arr = [3, -3, 5, 4, -87, 5, -8]
//
// function getNegative(arg) {
//     let res = [];
//
//     for (let i = 0; i < arg.length; i++) {
//         if (arg[i] < 0) {
//             res.push(arg[i])
//         }
//     }
//     return res
// }
//
// console.log(getNegative(arr))