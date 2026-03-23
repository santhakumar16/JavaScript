//Global Scope:

let name = 'Santha'

function greet(){
    console.log(name);
}
greet();            //Santha
console.log(name); // Santha


//Function Scope:

function test(){
    var age = 21
    console.log(age);
}
test();     //21

// console.log(age); //Error.


//Block Scope:

if(true){
    let x = 4
    let y = 7
    console.log(x);
    console.log(y);
}
// console.log(x); //Error
// console.log(y); //Error

//lexical Scope:

function outer(){
    let name = 'Santha';
    function inner(){
        console.log(name);
    }
    inner();
}
outer();

