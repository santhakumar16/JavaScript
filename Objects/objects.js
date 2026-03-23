/*
    Objects in JavaScript:
        An object is a collection of key–value pairs used to store related data.

        Syntax:
            let objectName = {
                key1 : value1,
                key2 : value2,
            };
*/

// Example : Simple Object

let person = {
    name : 'santha',
    age : 21,
    city : 'vellore'
}
console.log(person.name);
console.log(person.age);

// Example : Object with Method

let user = {
    name : 'Santha Kumar',
    dept : 'Info Tech',
    greet : function(){
        console.log('Hello '+ this.dept); //this refers to the current object (user)
    }
}
user.greet()


// Example : Add and Update Properties:

let student = {
    name : 'Santha',
    marks : 80
}

//  Add property;

student.grade = 'A+'

//Update property;

student.marks = 90

console.log(student.marks,student.grade);



// Example : Nested Object;

let college = {
    name : 'DSCET',
    Year : 'Final Year',
    dept :{
        name : 'Santha',
        reg : 310522205044,
    }
}

console.log(college.dept.reg);


// Example : Object with Array and Boolean:

let data = {
    name : 'Santha',
    age : 22,
    isStudent : true,
    skills :['HTML','CSS','JS']
}

console.log(data.skills[2]);
