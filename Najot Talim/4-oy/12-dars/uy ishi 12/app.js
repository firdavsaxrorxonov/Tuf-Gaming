// 1-masala

// console.log(sayHi());
// var name = 'John'
//
// function sayHi() {
//     return `Hello ${name}!`
// }

// Ushbu kodda natija Hello undefined! degan javob qaytaradi chunki, HOISTING hodisasi yyuz beryapti shuning uchun deklaratsiyalar avtamatik yuqoriga kotarilib qolyapti.

// 2-masala

// 1-usul
//
// sayHello();
//
// function sayHello() {
//     console.log("Hello!");
// }

// bu degan yani function decloratio hoistingda butun funksiyani kodning eng yuqorisiga kotarilishi boladi


// 2-usul

// console.log(a);
// var a = 5;

//bunda var bilan elon qilingan ozgaruvchilar hositingga ucraydi ammo ularga qiymat underfined qaytaradi

// 3-usul
// sayHi();
//
// var sayHi = function () {
//     console.log("Hi!");
// };


//function expression histingga ucharamaydi. Yani tepadan qilingan usul hato beradi

// 3-masala
// 1-usul
// console.log(a)
// let a = 'salom'
// 2-usul
// console.log(b)
// const b = 5
// 3-ususl
// {
//     console.log(c)
//     let c = 15
// }

// 4-masala

// let a = 5;
// {
//     console.log(a)
//     let a = 2
// }

//bu kodda hatolik yuz beradi yani block scope va tdz hodisasi yuz berip hatolik keltirib chiqaryapti

// 5-masala
// console.log(myFunc());
//
// function myFunc() {
//     return "Hello!";
// }


// const obj = new Class();
//
// class Class {
//     constructor() {
//         this.name = "Class";
//     }
// }


// 6-masala
// const company = {
//     name: 'Tech Corp', location: {
//         country: 'USA', city: {
//             name: 'Silicon Valley', zipCode: 95051
//         }
//     }, employees: [{id: 1, name: 'John'}, {id: 2, name: 'Jane'}]
// };
//
// const {
//     name: companyName, location: {
//         country, city: {name: cityName, zipCode}
//     }, employees: [{id: firstEmployeeId, name: firstEmployeeName}]
// } = company;
//
// console.log(companyName);
// console.log(country);
// console.log(cityName);
// console.log(zipCode);
// console.log(firstEmployeeId);
// console.log(firstEmployeeName);

// 7-masala
// const data = [1, [2, 3], [4, [5, 6]], 7, 8];
//
// const [a] = data;
// console.log(a); // 1
//
// const [, [b, c]] = data;
// console.log(b);
// console.log(c);
//
// const [, , [d, [e, f]]] = data;
// console.log(d);
// console.log(e);
// console.log(f);
//
// const [, , , g, h] = data;
// console.log(g);
// console.log(h);
//
// const [i, ...res] = data;
// console.log(i);
// console.log(res);

// 8-masala
// function person({name, age}) {
//     console.log(`Salom, ${name} sening yoshing ${age} da.`);
// }
//
// const user = {name: "Jahongir", age: 25};
// person(user);


// 9-masala
// let a = 5, b = 3, c = 18, d = 12;
//
// [a, b, c, d] = [d, c, b, a];
//
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);

// 10-masala
// const defaults = {theme: 'light', lang: 'en'}
// const userSettings = {theme: 'dark'}
// const additional = {fontSize: 14}
//
// const res = {...defaults, ...userSettings, ...additional}
// console.log(res)

// 12-masala
// const array = [1, 2, 4, 5];
//
// const newArray = [...array.slice(0, 2), 3, ...array.slice(2)];
//
// console.log(newArray);
//

// 13-masala

// function array(...num) {
//     return num.reduce((value, index) => value + index, 0);
// }
//
// console.log(array(1, 2, 3, 4, 5));
// console.log(array(10, 20));

