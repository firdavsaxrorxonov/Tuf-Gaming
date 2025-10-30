// Promise -> VADA

// let isMarried = true;
// let promise = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     if (isMarried) {
//       resolve("Baxtli")
//     } else {
//       reject("Afsuski")
//     }
//   }, 3000)
// })


// promise
//   .then(data => {
//     console.log(data);
//   })
//   .catch(error => {
//     console.log(error);
//   })
//   .finally(() => {
//     console.log("Tugadi");
//   })



// let promise1 = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     resolve(1)
//   }, 3000)
// })

// let promise2 = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     resolve(2)
//   }, 2000)
// })

// let promise3 = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     resolve(3)
//   }, 1000)
// })

// Promise.all([promise1, promise2, promise3])
//   .then(responses => {
//     console.log(responses);
//   })
//   .catch(error => {
//     console.log(error)
//   })


async function test() {
  return 1;
}

let a = test()
console.log(a);


// .then(data => {
//   console.log(data)
// })
