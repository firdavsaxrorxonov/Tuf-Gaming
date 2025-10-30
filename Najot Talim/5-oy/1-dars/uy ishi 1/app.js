// 1-masala
// const numSum = (function (arr) {
//     let sum = 0;
//     for (let num of arr) {
//         sum += num;
//     }
//     return sum
// })([1, 3, 4, 6, 7])
//
// console.log(numSum)


// 2-masala
// const numKvadrat = (function (arr) {
//     return arr.reduce((a, b) => a * b);
// })([5, 5])
//
// console.log(numKvadrat);

// 3-masala
// function copyAdd(obj, new1, new2) {
//     const newObj = {...obj};
//     newObj[new1] = new2;
//     return newObj;
// }
//
// const person = {name: "Ali", age: 25};
// const newPerson = copyAdd(person, "city", "Tashkent");
//
// console.log(newPerson);

// 4-masala
// function incrementNums(arr) {
//     const incrementArray = arr.map(element => element * 2);
//     return incrementArray;
// }
//
// const numbers = [1, 2, 3, 4];
// const incrementNumbers = incrementNums(numbers);
//
// console.log(incrementNumbers);

// 5-masala
// function clone(obj) {
//     return JSON.parse(JSON.stringify(obj));
// }
//
// const original = {
//     name: "Ali",
//     age: 25,
//     address: {
//         city: "Tashkent",
//         street: "Amir Temur ko'chasi",
//     },
//     hobbies: ["football", "coding"],
// };
//
// const cloned = clone(original);
//
// cloned.address.city = "Samarqand";
// cloned.hobbies.push("reading");
//
// console.log(cloned);

// 6-masala

// const massiv1 = [1, 3, 4, 5, 5]
// const massiv2 = [6, 7, 8, 9, 10]
// const res = [...massiv1, ...massiv2]
// console.log(res)

// 7-masala
// function ortiqchaQiymat(arr) {
//     if (arr.length === 0) {
//         return 0
//     }
//     const sum = arr.reduce((a, b) => a + b, 0);
//     return sum / arr.length
// }
//
// const arr = [1, 2, 3, 4, 5]
// console.log(ortiqchaQiymat(arr))

// 8-masla

// function callBack(arr, callback) {
//     const res = [];
//     for (let i = 0; i < arr.length; i++) {
//         res.push(callback(arr[i], i, arr));
//     }
//     return res;
// }
//
// const array = [1, 2, 3, 4, 5];
// const kvadrat = callBack(array, (element) => element ** 2);
// console.log(kvadrat);


// 9-masala
// function filterArray(arr, callback) {
//     const res = [];
//     for (let i = 0; i < arr.length; i++) {
//         if (callback(arr[i], i, arr)) {
//             res.push(arr[i]);
//         }
//     }
//     return res;
// }
//
// const array = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const toqSonlar = filterArray(array, (element) => element % 2 !== 0);
// console.log(toqSonlar);

// 10-masala
// function factorial(n) {
//     if (n === 0 || n === 1) {
//         return 1;
//     }
//     return n * factorial(n - 1);
// }
//
// console.log(factorial(5));

// 11-masala

// function fibonacci(n) {
//     if (n === 0) {
//         return 0;
//     }
//     if (n === 1) {
//         return 1;
//     }
//     return fibonacci(n - 1) + fibonacci(n - 2);
// }
//
// console.log(fibonacci(6));

// 12-masala

// function sumNumbers(...numbers) {
//     let sum = 0;
//     for (let number of numbers) {
//         sum += number;
//     }
//     return sum;
// }
//
// console.log(sumNumbers(...[1, 2, 3, 4, 5]));

// 13-masala

// function returnKeys() {
//     return Object.keys(car);
// }
//
// const car = {
//     name: 'Bmw',
//     color: 'Black',
//     horsePower: 1200
// }
//
// console.log(returnKeys());

// 14-masala
//
// function returnValues() {
//     return Object.values(car);
// }
//
// const car = {
//     name: 'Bmw',
//     color: 'Black',
//     horsePower: 1200
// }
//
// console.log(returnValues());
//

// 15-masala

// function returnEntries() {
//     return Object.entries(car);
// }
//
// const car = {
//     name: 'Bmw',
//     color: 'Black',
//     horsePower: 1200
// }
//
// console.log(returnEntries());

// 16-masala

// function objToJsonAndToObj(obj) {
//     const toJson = JSON.stringify(obj);
//     const toObj = JSON.parse(toJson);
//     return toObj;
// }
//
// const car = {
//     name: 'Bmw',
//     color: 'Black',
//     horsePower: 1200
// }
//
// console.log(objToJsonAndToObj(car));

// 17-masala

// function parseJson(jsonString) {
//     return JSON.parse(jsonString);
// }
//
// const jsonString = '{"name": "Ali", "age": 25, "address": {"city": "Tashkent"}}';
//
// console.log(parseJson(jsonString));

// 18-masala

// function removeSpaces(str) {
//     return str.split(' ').join('');
// }
//
// const string = "Assalomu alaykum!";
// console.log(removeSpaces(string));


// 19-masala
// function smallToLarge(str) {
//     return str.toUpperCase()
// }

// const string = 'hello world'
// console.log(smallToLarge(string))

// 20-masala

// function smallToLarge(str) {
//     return str[0].toUpperCase() + str.slice(1);
// }

// const string = 'hello world'
// console.log(smallToLarge(string))

// 21-masala

// function removeSpaces(str) {
//     return str.trimEnd()
// }
//
// const string = "Assalomu alaykum!   ";
// console.log(removeSpaces(string));

// 22-masala
//
// function splits(str) {
//     return str.split(' ')
// }
//
// const string = "Assalomu alaykum!";
// console.log(splits(string));

// 23-masala

// function splits(str) {
//     return str.split('').reverse().join('')
// }
//
// const string = "Assalomu alaykum!";
// console.log(splits(string));


// 24-masala
// function countWords(str) {
//     const words = str.trim().split(/\s+/);
//     return words.length;
// }
//
// const string = "Assalomu alaykum!";
// console.log(countWords(string));


// 25-masala


// function removeVowels(str) {
//     return str.replace(/[aeiouAEIOU]/g, '');
// }
//
// const inputString = "Assalomu alaykum!";
// const result = removeVowels(inputString);
//
// console.log(result);


// 26-masala
// function getSubstringFromIndex(str, index) {
//     return str.slice(index);
// }
//
// const inputString = "Assalomu alaykum!";
// const startIndex = 8;
// const result = getSubstringFromIndex(inputString, startIndex);
//
// console.log(result);

// 27-masala

// function truncateString(str, length) {
//     return str.slice(0, length);
// }
//
// const inputString = "Assalomu alaykum!";
// const maxLength = 8;
// const result = truncateString(inputString, maxLength);
//
// console.log(result);


// 28-masala

// function replaceWord(str, oldWord, newWord) {
//     return str.replace(oldWord, newWord);
// }
//
// const inputString = "Assalomu alaykum, dunyo!";
// const result = replaceWord(inputString, "dunyo", "Olam");
//
// console.log(result);

// 29-masala

// function convertToLowerCase(str) {
//     return str.toLowerCase();
// }

// const inputString = "Assalomu Alaykum!";
// const result = convertToLowerCase(inputString);

// console.log(result);


// 30-masala
// function extractNumbers(str) {
//     return str.match(/\d+/g) || [];
// }
//
// const inputString = "Salom, men 25 yoshdaman va 2025 yil boshlanayapti.";
// const result = extractNumbers(inputString);
//
// console.log(result);
