// console.log(Number.MAX_SAFE_INTEGER);
// console.log(Number.MAX_SAFE_INTEGER + 2);
//
// let age = 2n;
// let weight = 105n;

// let a = 6;

// a++;
// ++a;

// console.log(a++)
// console.log(++a)
// console.log(a)
//
// let b = 7;
// b--;
// console.log(b)


// solishtirish operatorlari

// let age1 = 6;
// let age2 = 60;

// >
// <
// >=
// <=
// ==
// ===
// !=
// !==

// let res = age1 != age2;
//
// console.log(res)


// let age = +prompt("Yoshingizni kiriting")
//
// if (age >= 18) {
//     console.log("Yoshingiz 18dan kotta")
// } else {
//     console.log("Yoshingiz 18dan kotta emas")
// }
//
//

let num1 = +prompt("1-son");
let num2 = +prompt("2-son");
let num3 = +prompt("3-son");

let max;
//
// if (num1 > num2) {
//     max = num1;
// } else {
//     max = num2;
// }
//
// console.log(max)

if (num1 > num2) {
    max = num1;
} else {
    max = num2;
}

if (max < num3) {
    max = num3;
}

console.log(max)