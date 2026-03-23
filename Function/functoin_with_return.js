/*
    Function with Return Value:
        Syntax:
            function functionName(parameters) {
                return value;
            }

*/

//Example — Add Two Numbers:

function add(a,b){
    return a + b
}
let result = add(4,5)
console.log('Sum = ' + result);


// Example — Check Even or Odd (Return Boolean):

function checkEvenOdd(num){
    return num % 2 === 0
}
console.log(checkEvenOdd(7));
console.log(checkEvenOdd(8));

