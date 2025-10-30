"use strict";
// optional parametr
function greet(name, salutation) {
    return salutation ? `${salutation}, ${name}!` : `Hello, ${name}!`;
}
// default value
function greet1(name, salutation = "Hello") {
    return `${salutation}, ${name}!`;
}
const add = (x, y) => x + y;
const multiply = (x, y) => x * y;
// 1-topshiriq
function hohlaganQiymat(value) {
    return value;
}
let result1 = hohlaganQiymat("salom");
let result2 = hohlaganQiymat(54);
