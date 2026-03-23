/*
    Using new Object():
        Syntax:
            let obj = new Object();
*/

// Example : Create Empty Object and Add Properties

let person = new Object()

person.name = 'Santha'
person.age = 22
person.city = 'Vellore'
console.log(person);


// Example : Access Properties;

console.log(person.name);
console.log(person['age']);

// Example : Add Method to Object;

let user = new Object()

user.name = 'Santha'
user.age = 21
user.greet = function(){
    console.log('Hello ' + this.age);
}

user.greet()


// Update and Delete Properties;

//Add property;
user.dept = 'Info Tech'

//delete property
delete user.age

console.log(user);


// Example : Nested Object;

let student = new Object()

student.name = 'Santha'
student.marks = new Object()

//Nested Object
student.marks.maths = 90
student.marks.ss = 70

console.log(student.marks);
console.log(student);


