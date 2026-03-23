/*1.if Statement:
    Syntax:
        if (condition) {
   // code to run if condition is true
}
*/

//Example :
let age = 20
if (age > 18){
    console.log('You are an adult');
}


/*2. if...else Statement:
    Syntax:
        if(condition){
            //code if true  
        }
        else{
            //code if false
            }
*/

//Example:

let mark = 50

if (mark >= 50){
    console.log('Pass');
}
else{
    console.log('Fail');
}


/*  3.if...else if...else:
    Syntax:
        if (condition1) {
            // code
        } else if (condition2) {
            // code
        } else {
            // code
        }   
*/

//Example:
let score = 50

if(score >= 80){
    console.log('Grade A');
}
else if(score >=70 ){
    console.log('Grade B');
}
else{
    console.log('Grade C');
    
}

/*  4.Nested Loop:
    Syntax:
        if (condition1) {
            if (condition2) {
            // code
            }
        }
*/

//Example:

let marks = 75
let attendances = 80

if( marks >= 50){
    if (attendances >= 75){
        console.log('Student Passed');
    }
    else{
        console.log('Low Attendances');
    }
}
else{
    console.log('Student Failed');
}

/*
    Switch:
    Syntax:
        switch (expression) {
        case value1:
            // code
            break;
        case value2:
            // code
            break;
        default:
            // code
}

*/

let day =1
switch(day) {
    case 1:
        console.log('Monday');
        break
    case 2:
        console.log('Tuesday');
        break
    default:
        console.log('Invalid Day');
}