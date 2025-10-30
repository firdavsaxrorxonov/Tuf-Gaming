//Shallow copy
let user = {
    name: 'John',
    age: 23
}

// let user1 = {...user}; Spread
// user1.age = 100
// console.log(user)

//Object assign
// let user1 = Object.assign({}, user)

//stringify
// let user1 = JSON.parse(JSON.stringify(user))

//Pure function

// function sum(a, b) {
//     return a + b;
// }
//
// console.log(sum(2, 5));

//inPure function

// let a = 20
//
// function sum(b) {
//     return a + b
// }
//
// console.log(sum(5))


// setTimeout(function (){
//     console.log('hello')
// }, 2000)
//
// setInterval(() => {
//     console.log('soat nechcha boldi')
// }, 1000)

// let i = 0;
// let timeout = setInterval(() => {
//     i++
//     console.log(i)
//     if (i == 5) {
//         clearInterval(timeout)
//     }
// }, 1000)


