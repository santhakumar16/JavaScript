/*
    Default Parameters (ES6):
        Syntax:
            function functionName(param = defaultValue) {
                // code
            }
*/

//Example: 1
function greeting(name = 'Guest'){
    console.log('Hello ' + name)
}
greeting('Santha')

//Example : 2

function add(a = 5, b = 6) {
    return a + b
}
console.log(add(6,7))


//Example — Message Function:

function message(text = 'Welcome!',user = 'User'){
    console.log(text + ' ' + user);
}
message()
message('Hello','Santha')