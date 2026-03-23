/*
    Call Back:
        A callback function is a function that is passed as an argument to another function and is executed later.

        Syntax:
            function mainFunction(data,callBack){
                //Do something
            callback(data)
            }

            function callBackFunction(result){
            console.log(result)
            }

            mainFunction(value,callbackFunction)
*/


//Examples:

function greet(name,callBack){
    console.log('Hello '+ name);
    callBack();
}

function sayBye(){
    console.log('GoodBye');
}

greet('Santha',sayBye);

//Example: 2

function calculate(a, b,operation) {
    return operation(a, b)
}
function add(a, b) {
    return a + b
}
console.log(calculate(5, 6, add))


//Example : Built-in Callback (setTimeout):

setTimeout(function(){
    console.log('Hello SK'); 
},3000)
