/*
    Closure for Data Privacy — Examples:
*/


function createCounter(){

    let count = 0

    return{
        increment: function(){
            count++
            console.log('Count:',count);
        },
        decrement: function(){
            count--
            console.log('Count:',count);
        }
    }
}
let counter = createCounter();
counter.increment();
counter.increment();
counter.decrement();


/*
    Example — User Password Protection:
*/

function createUser(password){
    let userPassword = password

    return{
        checkPassword: function(input){
            if( input == userPassword){
                console.log('Access Granted');
            }
            else{
                console.log('Wrong Password');
            }
        }
    }
}
let user = createUser('143143')
user.checkPassword('143143')
user.checkPassword('143142')