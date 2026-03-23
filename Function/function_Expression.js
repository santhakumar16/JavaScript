
/*
    Function Expression = function stored in a variable:
        Syntax:
            let variableName = function(parameters) {
                    // code
            };
 */
            
/*
    Anonymous Function:A function without a name.
        Syntax:
            function(parameters) {
                // code
            }
*/


let add = function(a,b){
    return a + b
}
console.log(add(5,6));

//Example — Even or Odd

let check = function(num){
    return num % 2 === 0 ? 'Even' : 'Odd'
}
console.log(check(7));



