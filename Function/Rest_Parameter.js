/*
    Rest Parameter:
        Rest parameters allow a function to accept any number of arguments and collect them into a single array.
        Syntax:
            function functionName(...args) {
                // args is an array
            }
*/

//Example — Sum of Numbers:

function sum(...number){
    let total = 0
    for (let i = 0; i < number.length; i++){
        total = total + number[i]
    }
    return total
}
console.log(sum(1,2,3,4,5));


//          OR

function sum1(...Numbers){
    let total1 = 0;
    for(let n of Numbers){
        total1 = total1 + n
    }
    return total1
}
console.log(sum1(1,2,3,4,5));

/*
    Example — Print All Names:
*/

function names(...name){
    console.log(name);
}
names('Santha','Kanna','rakesh')

//          OR

function names1(...name1){
    if (name1 == 'Santha'){
        console.log('True');
    }
    else{
        console.log('False');
        
    }
}
names1('Santha')


/*
    Example — With Normal + Rest Parameters:
*/

function shoeDetails(name,age,...skills){
    console.log('Name ',name);
    console.log('Age ',age);
    console.log('Skills ',skills);
}

shoeDetails('Santha',21,'SQL','FrontEnd','Logical Thinking')

