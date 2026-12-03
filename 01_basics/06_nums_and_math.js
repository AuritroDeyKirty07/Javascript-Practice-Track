const score = 400;
// console.log(score);

const balance = new Number(100);
// console.log(balance);

// console.log(balance.toString().length);
// console.log(balance.toFixed(1));

const otherNumber = 123.8966;

// console.log(otherNumber.toPrecision(4));

const hundreds = 1000000;
// console.log(hundreds.toLocaleString('en-IN'));

// +++++++++++++ Maths +++++++++++++++++++++++++++++

// console.log(Math);
// console.log(Math.abs(-4));
// console.log(Math.round(4.6));
// console.log(Math.ceil(4.2));
// console.log(Math.floor(4.9));
// console.log(Math.min(4, 3, 6, 8));
// console.log(Math.max(4, 3, 6, 8));

console.log(Math.random());
console.log(Math.random() * 10 + 1);
console.log(Math.floor(Math.random() * 10) + 1);

const min = 10;
const max = 20;

console.log(Math.floor(Math.random() * (max - min + 1)) + min);

// const balance = new Number(100)
// undefined
// balance.length()
// VM566:1 Uncaught TypeError: balance.length is not a function
//     at <anonymous>:1:9
// (anonymous) @ VM566:1
// balance.toString.length
// 1
// balance.toFixed(1)
// '100.0'
// let cd = 123.34532
// undefined
// cd.toPrecision(5)
// '123.35'
// let hundreds = 1000000
// undefined
// hundreds.toLocaleString('en-IN')
// '10,00,000'
// hundreds
// 1000000
// console.log(Math.abs(-4))
// VM933:1 4
// undefined
// typeof score
// 'undefined'
// let score = 400
// undefined
// typeof score
// 'number'
// score.toString()
// '400'
// typeof score
// 'number'
// typeof score.toString()
// 'string'
