// 1-masala

// function num(son) {
//     if (son % 2 == 0) {
//       return "juft"
//     } else {
//         return "toq"
//     }
// }
//
// let res = num(7);
// console.log(res)

// 2-masala

// function maxElement(num1, num2) {
//     let max;
//     if (num1 > num2) {
//         max = num1;
//     } else {
//         max = num2;
//     }
//     return max
// }
//
// let res = maxElement(4, 1)
// console.log(res)

// 3-masala

// function musbatManfiy(num) {
//     if (num< 0) {
//         return "manfiy"
//     } else {
//         return "musbat"
//     }
// }
//
// let res = musbatManfiy(-8)
// console.log(res)

// 4-masala

// function yigindi(num1, num2) {
//     return num1 + num2;
// }
//
// let res = yigindi(8, 9)
// console.log(res)

// 5-masala

// function kvadrat(num) {
//     return num ** 2
// }
//
// let res = kvadrat(8)
// console.log(res)

// 6-masala

// function boluv(num1, num2) {
//     return num1 / num2;
// }
//
// let res = boluv(8, 2)
// console.log(res)

// 7-masala

// function son(num) {
//     if (num === 0) {
//         return 'nol'
//     } else if (num > 0) {
//         return 'musbat'
//     } else {
//         return 'manfiy'
//     }
// }
//
// let res = son(-9)
// console.log(res)

// 8-masala
// function faktorial(num) {
//     if (num < 0) {
//         return "son kiriting";
//     }
//     let res = 1;
//     for (let i = 1; i <= num; i++) {
//         res *= i;
//     }
//     return res;
// }
//
// console.log(faktorial(5));


// 9-masala

// function son(num) {
//     if (num % 10 == 0) {
//         return 'bolinadi'
//     } else {
//         return 'bolinmaydi'
//     }
// }
//
// let res = son(71)
// console.log(res)

// 10-masala

// function ortaArifmetik(num1, num2) {
//     return (num1 + num2) / 2;
// }
//
// let res = ortaArifmetik(9, 9)
// console.log(res)

// 11-masala

// function maxElements(num1, num2, num3) {
//     let max;
//     if (num1 > num2 && num1 > num3) {
//         max = num1;
//     }else if (num2 > num1 && num2 > num3) {
//         max = num2;
//     }else if (num3 > num1 && num3 > num2) {
//         max = num3;
//     }
//     return max
// }
//
// let res = maxElements(80, 445, 10)
// console.log(res)

// 12-masala

// function juftToq(num) {
//     if (num % 2 != 0) {
//         return num + 1;
//     }else {
//         return num
//     }
// }
//
// let res = juftToq(9)
// console.log(res)

// 13-masala

// function raqamlarYigindisi(num) {
//     let sum = 0;
//     while (num !== 0) {
//         sum += num % 10;
//         num = Math.floor(num / 10);
//     }
//     return sum;
// }
//
// console.log(raqamlarYigindisi(1234));

// 14-masala

// function son(num) {
//     num = Math.abs(num);
//     let oxirgi = num % 10;
//     let birinchi = num;
//
//     while (birinchi >= 10) {
//         birinchi = Math.floor(birinchi / 10);
//     }
//
//     return Math.abs(birinchi - oxirgi);
// }
//
// console.log(son(1234));


// 15-masala

// function trueFalse(num) {
//     if (num > 0) {
//         return true;
//     } else {
//         return false;
//     }
// }
//
// let res = trueFalse(8)
// console.log(res)

// 16-masala

// function sonlarYigindisi(num1, num2) {
//     let sum = 0;
//     for (let i = num1; i <= num2; i++) {
//         sum += i
//     }
//     return sum;
// }
//
// let res = sonlarYigindisi(1, 48)
// console.log(res)

// 17-masla
// function kabisa(yil) {
//     if ((yil % 4 === 0 && yil % 100 !== 0) || (yil % 400 === 0)) {
//         return true;
//     }
//     return false;
// }
//
//
// console.log(kabisa(2024));
// console.log(kabisa(1900));
// console.log(kabisa(2000));

// 18-masala
// function son(num) {
//     return num.toString().split('');
// }
//
// console.log(son(1234));


// 19-masala

// function son(num1, num2) {
//     return num1 % num2;
// }
//
//
// console.log(son(10, 3));
// console.log(son(20, 6));


// 20-masala

// function son(num) {
//     if (num <= 1) {
//         return false;
//     }
//     if (num <= 3) {
//         return true;
//     }
//
//     if (num % 2 === 0 || num % 3 === 0) {
//         return false;
//     }
//
//     for (let i = 5; i * i <= num; i += 6) {
//         if (num % i === 0 || num % (i + 2) === 0){
//             return false;
//         }
//     }
//
//     return true;
// }
//
// console.log(son(5));
// console.log(son(10));
// console.log(son(13));


// 21-masala

// function kvadratYigindi(num1, num2) {
//     return num1 ** 2 + num2 ** 2;
// }
//
// let res = kvadratYigindi(8, 8)
// console.log(res)

// 23-masala

// function son(num) {
//     return num ** 3
// }
//
// let res = son(9)
// console.log(res)


// 24-masala

// function son(num) {
//     if (num < 0) {
//         return "musbat son kiriting";
//     }
//     return Math.sqrt(num);
// }
//
// console.log(son(16));
// console.log(son(25));
// console.log(son(-4));



