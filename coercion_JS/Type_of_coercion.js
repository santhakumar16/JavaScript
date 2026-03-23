// Implicit Coercion:

//1. String coercion:

console.log(1 + '4' + 3);   //Number t0o String

//2.Numeric coercion:

console.log('5' - '4'); //String to Number
console.log('9' - '3');

//3.Boolean:

console.log(!'hello');
console.log(false - 2);
console.log(true - 1);


//Explicit Coercion:

//1.Convert to number:

console.log(Number('143'));
console.log(parseInt('254px'));
console.log(parseFloat('143.14'));
console.log(Number(true));
console.log(Number(false));


//2.Convert to String:

console.log(String(143));
console.log((143).toString());
console.log(String(true));
console.log(String(false));

//Convert to Boolean:

console.log(Boolean(1));      // true
console.log(Boolean(0));      // false
console.log(Boolean("Hello"));// true
console.log(Boolean(""));     // false
console.log(Boolean(null));   // false
