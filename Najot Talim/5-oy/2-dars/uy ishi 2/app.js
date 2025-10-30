// 1-masala
// function reverseText(str) {
//     return str.split('').reverse().join('');
// }
//
// console.log(reverseText('Salom Odil'));

// 3-masala
// function countToUpperCaseTexts(sentence) {
//     return [...sentence].filter(char => char >= 'A' && char <= 'Z').length;
// }
//
// let text = "Salom Mening Ismim Anvar";
// let res = countToUpperCaseTexts(text);
// console.log(res);


// 4-masala
// function toUpperCase(str) {
//     let arr = str.split(' ');
//     arr = arr.map(function (value) {
//         return value[0].toUpperCase() + value.slice(1);
//     });
//     return arr.join(' ');
// }
//
// console.log(toUpperCase('salom mening ismim begzod'));


// 5-masala
// function replaceCharacter(str, oldSign, newSign) {
//     return str.replaceAll(oldSign, newSign);
// }
//
// let res = replaceCharacter("Salom, dunyo!", ",", "-");
// console.log(res);

// 6-masala

// function countTexts(str) {
//     let arr = str.split(' ');
//     return arr.length;
// }
//
// console.log(countTexts("Salom dunyo"))

// 7-masala
// function isPalindrome(str) {
//     str = str.toLowerCase().replace(/[^a-z0-9]/g, "");
//     return str === str.split("").reverse().join("");
// }
//
// console.log(isPalindrome("Tovuq suvot"));

// 8-masala
// function reverseWords(str) {
//     return str.split(" ").map(word => word.split("").reverse().join("")).join(" ");
// }
//
// console.log(reverseWords("Salom dunyo!"));


// 9-masala
// function removeDuplicateWords(str) {
//     return [...new Set(str.split(" "))].join(" ");
// }
//
// console.log(removeDuplicateWords("Salom dunyo dunyo! Salom"));


// 10-masala
// function findIndex(str, char) {
//     return str.indexOf(char);
// }
//
// console.log(findIndex("Salom dunyo!", "d"));


// 11-masala
// function removeVowels(str) {
//     return str.split('').filter(char => !"aeiouAEIOU".includes(char)).join('');
// }
//
// console.log(removeVowels("Salom dunyo!"));


// 13-masala
// function findLongestWord(str) {
//     let words = str.split(" ");
//     let longestWord = words.sort((a, b) => b.length - a.length)[0];
//     return longestWord;
// }
//
//
// console.log(findLongestWord("qalesan Begzod"));

// 14-masala
// function dotsText(str, length) {
//     if (str.length > length) {
//         return str.slice(0, length) + '...';
//     } else {
//         return str;
//     }
// }
//
// console.log(dotsText("Salom dunyo!", 10));


// 15-masla
// function countVowelsAndConsonants(str) {
//     let vowels = 0;
//     let consonants = 0;
//
//     for (let char of str.toLowerCase()) {
//         if (/[aeiou]/.test(char)) {
//             vowels++;
//         } else if (/[bcdfghjklmnpqrstvwxyz]/.test(char)) {
//             consonants++;
//         }
//     }
//
//     return { vowels, consonants };
// }
//
// console.log(countVowelsAndConsonants("Salom dunyo!"));

// 16-masala
// function joinWordsSign(str, separator) {
//     return str.split(" ").join(separator);
// }
//
// console.log(joinWordsSign("Salom dunyo bu yerda", "-"));

// 17-masala

// function toUpperCase(str) {
//     return str.toUpperCase();
// }
//
// console.log(toUpperCase("salom dunyo!"));

// 18-masala
// function extractNumbers(str) {
//     return str.match(/\d+/g) || [];
// }
//
// console.log(extractNumbers("Salom 123, dunyo 4567!"));

// 19-masala
// function trimSpaces(str) {
//     return str.trim();
// }
//
// console.log(trimSpaces("   Salom dunyo!   "));

// 20-masala
// function findMaxByKey(arr, key) {
//     return Math.max(...arr.map(obj => obj[key]));
// }
//
// const people = [
//     {name: "Ali", age: 25},
//     {name: "Zarif", age: 30},
//     {name: "Aysha", age: 28}
// ];
//
// console.log(findMaxByKey(people, "age"));

// 21-masala

// function sortByKeyAsc(arr, key) {
//     return arr.sort((a, b) => a[key] - b[key]);
// }
//
// const people = [
//     { name: "Ali", age: 25 },
//     { name: "Zarif", age: 30 },
//     { name: "Aysha", age: 28 }
// ];
//
// console.log(sortByKeyAsc(people, "age"));

// 22-masala
// function sumByKey(arr, key) {
//     return arr.reduce((sum, obj) => sum + obj[key], 0);
// }
//
// const people = [
//     { name: "Ali", age: 25 },
//     { name: "Zarif", age: 30 },
//     { name: "Aysha", age: 28 }
// ];
//
// console.log(sumByKey(people, "age"));

// 23-masala
// function filterByKey(arr, key, condition) {
//     return arr.filter(obj => condition(obj[key]));
// }
//
// const people = [
//     { name: "Ali", age: 25 },
//     { name: "Zarif", age: 17 },
//     { name: "Aysha", age: 28 }
// ];
//
// console.log(filterByKey(people, "age", age => age > 18));

// 24-masala
// function getUniqueValuesByKey(arr, key) {
//     return arr
//         .map(obj => obj[key])
//         .filter((value, index, self) => self.indexOf(value) === index);
// }
//
// const people = [
//     {name: "Ali", age: 25},
//     {name: "Zarif", age: 30},
//     {name: "Aysha", age: 28},
//     {name: "Ahmed", age: 25}
// ];
//
// console.log(getUniqueValuesByKey(people, "age"));


// 25-masala
// function addFullName(arr) {
//     return arr.map(obj => {
//         obj.fullName = obj.firstName + " " + obj.lastName;
//         return obj;
//     });
// }
//
// const people = [
//     { firstName: "Ali", lastName: "Karimov" },
//     { firstName: "Zarif", lastName: "Toshpulatov" },
//     { firstName: "Aysha", lastName: "Nazarova" }
// ];
//
// console.log(addFullName(people));

// 26-masala
// function updateObject(arr, condition, newValues) {
//     const obj = arr.find(condition);
//     if (obj) {
//         Object.assign(obj, newValues);
//     }
//     return arr;
// }
//
//
// const people = [
//     {name: "Ali", age: 25},
//     {name: "Zarif", age: 30},
//     {name: "Aysha", age: 28}
// ];
//
// console.log(updateObject(people, obj => obj.age === 25, {name: "Ahmad", age: 26}));

// 27-masala
// function removeObjectByKey(arr, key, value) {
//     return arr.filter(obj => obj[key] !== value);
// }
//
// const people = [
//     { id: 1, name: "Ali", age: 25 },
//     { id: 2, name: "Zarif", age: 30 },
//     { id: 3, name: "Aysha", age: 28 }
// ];
//
//
// console.log(removeObjectByKey(people, "id", 2));

o