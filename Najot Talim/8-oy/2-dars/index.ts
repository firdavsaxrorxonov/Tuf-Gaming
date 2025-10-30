// optional parametr
function greet(name: string, salutation?: string): string {
  return salutation ? `${salutation}, ${name}!` : `Hello, ${name}!`;
}

// default value
function greet1(name: string, salutation: string = "Hello"): string {
  return `${salutation}, ${name}!`;
}

// function type
type MathFunction = (x: number, y: number) => number;

const add: MathFunction = (x, y) => x + y;
const multiply: MathFunction = (x, y) => x * y;

// 1-topshiriq
function hohlaganQiymat<T>(value: T): T {
  return value
}

let result1 = hohlaganQiymat<string>("salom")
let result2 = hohlaganQiymat<number>(54)
