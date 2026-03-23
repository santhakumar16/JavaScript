/*
   For Loop Examples:
 */

for (let i = 1; i <= 5; i++) {
    console.log(i);
}
console.log('------------------------------------------------------');

/*
    Print Even Numbers (1 to 10):
*/
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
console.log('------------------------------------------------------');
/*
   Sum of Numbers from 1 to 5
*/

let sum = 0;

for (let i = 1; i <= 5; i++) {
    sum = sum + i
}
console.log('Total:', sum);
console.log('------------------------------------------------------');
/*
    Print Multiplication Table (5)
*/

let tableNum = 5;

for (let i = 1; i <= 10; i++) {
    console.log(tableNum + 'x' + i + '=' + (tableNum * i));
}

console.log('------------------------------------------------------');
/*
    Task 1 - Factorial Number:
*/

let factorialNum = 5
let factorial = 1

for (let i = 1; i <= factorialNum; i++) {
    factorial = factorial * i
}
console.log('Factorial =', factorial);
console.log('------------------------------------------------------');

/*
    Task 2 -prime Number: hint (num % i)
*/

let num2 = 9
let isPrime = true

if (num2 <= 1) {
    isPrime = false
}
else {
    for (let i = 2; i < num2; i++) {
        if (num2 % i === 0) {
            isPrime = false
            break;
        }
    }
}
if (isPrime) {
    console.log(num2 + ' is a prime number');
}
else {
    console.log(num2 + " isn't a prime number");

}
console.log('------------------------------------------------------');
/*
    Example : While Loop
*/

let i = 1

while (i <= 10) {
    console.log(i);
    i++;
}
console.log('------------------------------------------------------');
/*
    Example : Multiplication Table (5)
*/

let num1 = 5
let mul = 1

while (mul <= 10) {
    console.log(num1 + 'x' + mul + '=' + (num1 * mul));
    mul++
}
console.log('------------------------------------------------------');

/*
    Task 1 - Odd number
*/
let value = 10
let odd = 1
while (odd <= value) {
    if (odd % 2 === 1) {
        console.log(odd);
    }
    odd++;
}
console.log('------------------------------------------------------');
/*
    Example : Break Statemnet:Stop loop at a specific number
*/

for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break;
    }
    console.log(i);
}

console.log('------------------------------------------------------');
/**
    Example :
 */

for (let a = 1; a <= 20; a++) {
    if (a % 7 === 0) {
        console.log('First multiple of 7:', a);
        break
    }
}
console.log('------------------------------------------------------');
/*
    Example : Stop when a match is found (search):
*/

let arr = [10, 20, 30, 40, 50]

for (let b = 1; b < arr.length; b++) {
    if (arr[b] === 30) {
        console.log('Found 30 at index:', b);
        break
    }
}
console.log('------------------------------------------------------');

/*
    Example :  Stop input validation loop
*/

let attempts = 1

while (attempts <= 3) {
    console.log('Attempt:', attempts);
    if (attempts === 3) {
        console.log('Max attempts reached');
        break
    }
    attempts++
}

console.log('------------------------------------------------------');
/*
    Continue Statemnet: Skip a Specific Number
*/

for (let c = 1; c <= 10; c++) {
    if (c === 9) {

        continue
    }
    console.log(c);
}

console.log('------------------------------------------------------');
/**
    Example:Print Only Even Numbers
 */

for (let even = 1; even <= 10; even++) {
    if (even % 2 !== 0) {
        continue
    }
    console.log(even);
}
console.log('------------------------------------------------------');

/*
    Example:Skip invalid values in array
*/

let arr1 = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5]

for (let arr2 = 0; arr2 < arr1.length; arr2++) {
    if (arr1[arr2] < 0) {
        continue
    }
    console.log(arr1[arr2]);
}
console.log('------------------------------------------------------');