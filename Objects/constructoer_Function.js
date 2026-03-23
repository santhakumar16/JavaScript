/*
    Constructor Function:
        A constructor function is a special function used to create multiple object with the same structure.
        Syntax:
            function functionName(parameter){
                this.property = value
            }
*/

// Example : Basic Constructor Example;

function person(name,age){
    this.name = name;
    this.age = age
}

let p1 = new person('Santha',21)
let p2 = new person('Kumar',22)

console.log(p1.name);
console.log(p2.age);


// Example : Constructor with Method:

function user(name,age){
    this.name = name
    this.age = age
    this.greet = function(){
        console.log('Hello ' + this.age);
    }
}
let u1 = new user('Santha',20)
u1.greet()

// Example : Add Property After Creation:

function student(name){
    this.name = name
}

let s1 = new student('Santha')

//Add 
s1.age = 22
console.log(s1);

console.log(s1.name,s1.age);


