// let age: number = 5;
// let username: string = 'Kimdir'
// let isMarried: boolean = false
// let empty: null = null
// let und: undefined = undefined
// let sym: symbol = Symbol()

// let age: number | string | boolean = 6;
// age = '5';
// age = false;


// let str = 'hello'

// console.log((str as string).length);


type CarType = {
  readonly name: string,
  year: number,
  color: string,
  isDamaged?: boolean,
  about(): void
}

let car: CarType = {
  name: 'BMW',
  year: 2025,
  color: 'black',
  about: function() {
    return 'Juda ham alo avtomobil.'
  }

};

car.year = 2025;
console.log(car);
