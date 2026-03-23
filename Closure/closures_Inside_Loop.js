/*
    Closures in JavaScript:
        Basic Syntax:
            function outer() {
                let value = "Hello";
                function inner() {
                    console.log(value); // access outer variable
                }
                 return inner;
            }

let myFunc = outer();
myFunc(); // still prints "Hello"
*/

//Examples:

function outer() {
    let message = 'Hello Santha'
    function inner() {
        console.log(message);
    }
    return inner
}
let myFunc = outer();
myFunc()

//      OR
function outer1() {
    let message = 'Santha'
    return function () {
        console.log(message);
    }
}
let myFunc1 = outer1()

myFunc()

// Another Simple Example:

function counter() {
    let count = 0
    return function () {
        count++
        console.log(count);
    }
}
let inc = counter();
inc()

//Example — Personal Greeting:

function greeting(name){
    return function(){
        console.log('Welcome '+ name );
    }
}
let greet = greeting('Santha')
greet()



/**
    Closures Inside Loops:
 */

for (let i = 1; i <= 10; i++){
    setTimeout(function(){
        console.log(i);
    },3000)
}


//Another Example — Array + Closure:

let func = []

for (let i = 0; i <= 5; i++){
    func.push(function(){
        console.log(i);
    })
}

func[0]()
func[3]()
func[2]()