/*
    Arrow Function:
        Arrow function = short syntax for writing functions.

        Syntax:
            const functionName = (parameters) => {
                // code
            };
*/

//Example : Add Two Numbers

let add = (a,b) => {
    return a + b;
}
console.log(add(4,5));


//Example : Even or Odd

let check = (num) => {
    return num % 2 === 0 ? 'Even' : 'Odd'
}
console.log(check(2));


//Example :No Parameter

const showMessage = () => {
    console.log('Welcome to JavaScript');
}
showMessage()