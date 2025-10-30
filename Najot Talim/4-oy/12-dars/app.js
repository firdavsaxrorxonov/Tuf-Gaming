// let messages = [
//     {message: 'Salom', time: '2024-18-18T07:40:16.937Z', from: 'John'},
//     {message: 'Salom', time: '2024-07-18T07:40:16.937Z', from: 'Doe'},
//     {message: 'Salom', time: '2024-11-18T07:40:16.937Z', from: 'Alex'},
// ]
//
// function lastSevenDays(arg) {
//     let today = new Date();
//
//     return arg.filter(value =>{
//         let msgTime = new Date(value.time);
//         return Math.abs(today.getDate() - msgTime.getDate()) <= 7;
//     })
// }
//
// console.log(lastSevenDays(messages));


//Destructuring assigment

// let fruits = ['olma', 'anjir', 'behi', 'anor', 'banan']
//
// // let [a, b, c] = fruits;
// let [a, , c, ...res] = fruits
// console.log(c)


// let car = {
//     name: 'Mercedes',
//     year: 2022,
//     color: 'black'
// }

// let {name, year} = car;
// let {name: carName = 'Bmw', year} = car;
// console.log(carName)


// Spread operatori



//rest
// function sum(a, ...items) {
//     console.log(items)
// }
//
// sum(1, 2, 3)

// function test() {
//     test()
// }
//
// test()



//rekursiv funksiya

function test(arg) {
    if (arg == 0) {
        return
    }

    console.log(arg)
    test(arg - 1)
}
test(10)