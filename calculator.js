const readline = require('readline');

//1. Find the absolute value of -45.67.
let absNum = -45.67;
let absoluteValue = Math.abs(absNum);
console.log(absoluteValue);

//2. Raise 5 to the power of 3.  
let powNum = Math.pow(5, 3);
console.log(powNum);

//3. Calculate the square root of 144. 
let rootNum = Math.sqrt(144);
console.log(rootNum);

//4. Determine the largest and smallest values from [3, 78, -12, 
//0.5, 27].

let maxNumb = Math.max(3, 78, -12, 0.5, 27);
let minNumb = Math.min(3, 78, -12, 0.5, 27);

console.log (maxNumb);
console.log (minNumb);

//5. Generate a random number between 1 and 50.

let randomNumber = Math.floor(Math.random() * 50) + 1;
console.log(randomNumber);

