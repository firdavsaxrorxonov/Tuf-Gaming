// let num = +prompt("sonni kiriting");
// let sum = 0;
//
// do {
//     sum += num;
//     num = +prompt("sonni kiriting");
// } while (num != 0)
//
// console.log(sum)


//Funksiyalar

// function test() {
//     console.log("Hello Firdavs");
// }
// test();

// function test(name, age) {
//     console.log(`Salom ${name} sizning yoshingiz ${age} da`)
// }
//
// test("Firdavs", 17)

// function sum(a, b) {
//     console.log("funksiya ishini boshladi")
//     return a + b;
//     console.log("funskiya tugatildi")
// }
//
// let res = sum (7, 8)
// console.log(res)

// function maxElements(num1, num2) {
//     let max;
//     if (num1 > num2) {
//         max = num1
//     } else {
//         max = num2
//     }
//     return max
// }
//
// let res = maxElements(8, 15)
// console.log(res)

// function sum(a, b) {
//     return a ** 2 + b ** 2;
// }
//
// let res = sum(3, 4); //25

// function sonlar(n) {
//     let sum = 0
//     let i = 1;
//     while (i <= n) {
//         i++
//         sum += i;
//
//     }
//     return sum;
// }
//
// let res = sonlar(10)
//
// console.log(res)

// function sonlar(n) {
//     let sum = 1;
//     for (let i = 1; i <= n; i++) {
//         if (i % 2 == 0) {
//             sum *= i
//         }
//     }
//     return sum
// }
//
// let res = sonlar(8);
// console.log(res);

// function sonlar(a, b) {
//     let conunter = 0;
//
//     let max;
//     let min;
//     if (a>b) {
//         max = a;
//         min = b;
//     } else {
//         max = b;
//         min = a;
//     }
//     for (let i = min; i <= max; i++) {
//         if (i % 3 == 0) {
//             conunter++;
//         }
//     }
//     return conunter;
// }
//
// let res = sonlar(8, 18);
// console.log(res)


//Regular function
function sum(a, b) {
    return a + b;
}

//Express function
const sum1 = function (a, b) {
    return a + b;
}

// Arrow funtion
const sum2 = (a, b) => {
    return a + b;
}

//arrow funtion
const sum3 = (a, b) => a + b;

// massivlar

let fruits = ["salom", true, 6, [4, 6], "xayr"];

console.log(fruits[3][1]);