/*
    Recursoin:
        Syntax:
            function functionName(parameters) {
                    // 1️⃣ Base condition (stop recursion)
                if (condition) {
                    return value;
                }
                    // 2️⃣ Recursive call (function calls itself)
                 return functionName(modifiedParameters);
            }
*/

//Example: Factorial

function factorial(num){
    if(num === 0){
        return 1
    }
    return num * factorial(num - 1)
}
console.log(factorial(5));


//Example 2 :Sum of First N Numbers

function sum(n){
    if(n === 1 ){
        return 1
    }
    return n + sum(n - 1)
}
console.log(sum(8));

//Example 3:Fibonacci Series:

function fibonacci(num1){
    if(num1 <= 1){
        return num1
    }
    return fibonacci(num1 - 1) + fibonacci(num1 - 2)
}
console.log(fibonacci(6));




