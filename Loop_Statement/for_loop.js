/*  1.for Loop:
        Syntax:
            for (initialization; condition; increment) {
                 // code
            }
*/

//Example :

for (let i = 1; i <=10; i++){
    console.log(i);
}

/*  2.while Loop:
        Syntax:
            while (condition) {
                // code
            }
*/

//Example:

let i = 1

while(i <= 3){
    console.log('Hlo');
    i++;
}


/*  3.do...while Loop:
        Syntax:
            do {
                // code
                } while (condition);

 */

//Example:

let a = 1;

do {
  console.log(a);
  a++;
}
 while (a <= 3);


/*  Jump Statements:
    1.break:
        Break is used to stop the loop immediately
 */

//Example:

for (let i = 1; i <= 10; i++){
    if (i === 3){
        break
    }
    console.log(i);
    
}

/*  Continue:
        continue is used to skip the current iteration and move to the next one.

*/

//Example:
        for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;
  }
  console.log(i);
}
