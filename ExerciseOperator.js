let x = 6;
let y = 3;

let z = (x <20 && y > 1);

console.log(z);


let a = 20;
let b = 10;
let c = (a < 20 || b > 9);

console.log(c)


let aa = 20;
let bb = 10;
let cc = (aa < 20 || bb > 10);
console.log(cc)



let name = null;
let text = "alaniel";
let result = name ?? text;
console.log(result);

let n = "mdc";
let t = "alaniel";
let r = n ?? t;
console.log(r);

let es = "alaniel";
let te = null;
let re = es ?? te;
console.log(re);


let ess = null;
let tee = null;
let ree = ess ?? tee;
console.log(ree);

//comparison operator

let num1 = 10;
let num2 = 10;

let com = (num1 === num2);
console.log(com);

let num3 = 10;
let num4 = "10";

let com1 = (num3 == num4);
console.log(com1);


//inequality operator

let num5 = 10;
let num6 = 20;

let com2 = (num5 !== num6);
console.log(com2);

let num7 = 10;
let num8 = 10;

let com3 = (num7 !== num8);
console.log(com3);


//greater than or equal to operator

let num9 = 20;
let num10 = 20;

let com4 = (num9 >= num10);
console.log(com4);

//less than or equal to operator

let num11 = 20;
let num12 = 30;

let com5 = (num11 <= num12);
console.log(com5);


//taking boolean input from user and converting it to boolean value

let input = prompt("Enter true or false: ");

let isTrue = (input.toLocaleLowerCase() === "true");

console.log("You entered: " + isTrue);



let namey = prompt("Enter your name:");

console.log(`Hello ${namey} `);

let agey = prompt("Enter your age:");


if(agey >= 18){
    console.log(`You are adult to vote. Your are ${agey} years old.`);
}



let op = prompt("Enter a a operator : ");


switch(op){
    case "+":
        let plus1 = parseInt(prompt("Enter first number: "));
        let plus2 = parseInt(prompt("Enter second number: "));
        console.log(`The sum of ${plus1} and ${plus2} is ${plus1 + plus2}`);
        break;

        case "-":

        let minus1 = parseInt(prompt("Enter first number: "));
        let minus2 = parseInt(prompt("Enter second number: "));
        console.log(`The difference of ${minus1} and ${minus2} is ${minus1 - minus2}`);
        break;
        
        case "*":
            let multiply1 = parseInt(prompt("Enter first number: "));
            let multiply2 = parseInt(prompt("Enter second number: "));
            console.log(`The product of ${multiply1} and ${multiply2} is ${multiply1 * multiply2}`);
            break;

        case "/":
            let divide1 = parseInt(prompt("Enter first number: "));
            let divide2 = parseInt(prompt("Enter second number: "));
            console.log(`The quotient of ${divide1} and ${divide2} is ${divide1 / divide2}`);
            break;
            
        default:
            console.log("Invalid operator");
}
