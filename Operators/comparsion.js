/* Comparison Operator:
    Comparison operators are used to compare two values.
*/

//1.Equal (==): Checks only value (not type).

let a = 5;
let b = 5;
let c = '5';
console.log( a == b );
console.log( a == c);

console.log('-------------------------------------------------');


//2.Strict Equal (===):


let x = 1;
let y = 1;
let z = '1';
console.log( x === y);
console.log( x === z);


//3. Not Equal (!=):

let x1 = 2;
let x2 = 3;
let x3 = 2;

console.log(x1 != x2);
console.log(x1 != x3);


//4.Strict Not Equal (!==):

let y1 = 2;
let y2 = '3';
let y3 = 2;

console.log(y1 !== y2);
console.log(y1 !== y3);

//5. Greater Than (>):

let num = 5;
let num1 = 10;

console.log(num1 > num);
console.log(num > num1);

//6.Less Than (<):

let num2 = 5;
let num3 = 7;

console.log(num2 < num3);
console.log(num3 < num2);

// 7.Greater Than or Equal (>=):

let number = 5;
let number1 = 6

console.log(number >= number1);
console.log(number1 >= number);

//8. Less Than or Equal (<=):

let number2 = 9;
let number3 = 5;

console.log(number2 <= number3);
console.log(number3 <= number2);

