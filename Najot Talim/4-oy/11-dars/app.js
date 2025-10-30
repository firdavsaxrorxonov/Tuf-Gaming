// let obj = {a: 1, b: 2, c: 3}
//
// function reverseObject(arg) {
//     let res = {}
//
//     for (let key in arg) {
//         res[arg[key]] = key
//     }
//     return res
// }
//
// console.log(reverseObject(obj))

// const obj = {a: 1, b: 2, c: 3};
//
// function maxElement(arg) {
//     let res = {}
//
//     for (const item in arg) {
//         if (typeof arg[item] === 'number') {
//             arg[item] *= 2
//         }
//         res[item] = arg[item];
//     }
//     return res;
// }
//
// console.log(maxElement(obj));

// let obj1 = {a: 1, b: 2};
// let obj2 = {c: 3, d: 4};
//
// let res = {...obj1, ...obj2};
// console.log(res)

// let arr = [1, 3, 4, 5, 7]
//
// function minElement(arg) {
//     let res = 0
//     let max = arg[0]
//
//     for (let i = 1; i < arr.length; i++) {
//         if (arg[i] > max) {
//             max = arg[i]
//             res = i
//         }
//     }
//     return res
// }
//
// console.log(minElement(arr))

// let arr1 = [1, 2, 3, 1, 4];
// let arr2 = [5, 3, 6, 2, 1, 1]
//
// let general = arr1.filter(value => {
//     return arr2.includes(value);
// })
//
// let res = []
// for (const iterator of general) {
//     if (!res.includes(iterator)) {
//         res.push(iterator);
//     }
// }
//
//
// console.log(res.length)


//Constructor function
// function Person(name, age, email) {
//     this.name = name
//     this.age = age
//     this.email = email
// }
//
// let john = new Person("John", 21, "john@gmail.com")


//IIFE

// (function(){
//     function test() {
//         console.log("Siz menga 1000% o'tkazdingiz")
//     }
//     let username = 'adminjon'
// })()

let users = [
    {id: 1, name: "John", age: 21},
    {id: 2, name: "Doe", age: 30},
    {id: 3, name: "Alex", age: 23}
]

let maxAge = users[0].age
let res = users[0];

for (const i of users) {
    if (i.age > maxAge) {
        maxAge = i.age;
        res = i
    }
}

console.log(res.name);