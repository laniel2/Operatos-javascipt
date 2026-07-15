

//Alaniel Salada BSIT - 3 
//Javascript Activity


//1

let name = prompt("What is your name?");
console.log(`Your name is  ${name}`);

//2
let num1 = parseFloat(prompt("Enter num1: "));
console.log(`First number: ${num1}`);
let num2 = parseFloat(prompt("Enter num2: "));
console.log(`Second number: ${num2}`);

//3

let sum = num1 + num2;
console.log(`sum ${sum}`);

let diff = num1 - num2;
console.log(`difference ${diff}`);

let product = num1 * num2;
console.log(`product num: ${product}`);

let quotient = num1 / num2;
console.log(`quotient num: ${quotient}`);

let remainder = num1 % num2;
console.log(`Remainder num: ${remainder}`);

let exponentiation = num1 ** num2;
console.log(`exponentiation number ${exponentiation}`);

//4

num1++;
console.log(`Increase num:  ${num1}`);

//5

num2--;
console.log(`Decrease number: ${num2}`);

//6

let varb = 75;

varb +=25;
console.log(`Your num: ${varb}`);

varb -=10;
console.log(`Your num: ${varb}`);

varb *=3;
console.log(`Your num: ${varb}`);

varb **=2;
console.log(`Your num: ${varb}`);

//7



let floor = Math.floor(num1);
let floor2 = Math.floor(num2);
console.log(`Your floor num: ${floor} ${floor2}`);

let ceil = Math.ceil(num1);
let ceil2 = Math.ceil(num2);
console.log(`Your ceil num: ${ceil} ${ceil2}`);

let round = Math.round(num1);
let round2 = Math.round(num2);
console.log(`Your round num: ${round} ${round2}`);

//8


let random = parseInt(prompt("Enter random number 10 - 20 "));

let randomnumber = Math.floor(Math.random() * (20 - 10 + 1)) + 10;
console.log(`Your input random number: ${random}`);
console.log(`Random number: ${randomnumber}`);

//9

let max = Math.max(10,20,30);
console.log(`Max number: ${max}`);

let min = Math.min(10,20,30);
console.log(`Min number : ${min}`);


//10

