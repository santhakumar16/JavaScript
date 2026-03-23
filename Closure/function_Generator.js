/*
    Function Generator Examples:
*/

function multipler(factor){
    return function(num){
        return num * factor
    }
}

let double = multipler(2)
let triple = multipler(3)

console.log(double(5));
console.log(triple(5));


// Example : 2

function greeting(message) {
  return function(name) {
    console.log(message + " " + name);
  };
}

let welcome = greeting("Welcome");
let hello = greeting("Hello");

welcome("Santha"); // Welcome Santha
hello("Kumar");    // Hello Kumar
