/*
    Array Creation in JavaScript:

*/

// Ways to Create Arrays:


// Example 1 : Ways to Create Arrays

let fruits = ['Apple','Banana','Orange']

console.log(fruits);


// Example 2 : Using new Array() Constructor

let numbers = new Array(1,2,3,4,5)
console.log(numbers);


//Example 3 : Using new Array() Constructor

let arr = []

arr[0] = 'HTML'
arr[1] = 'CSS'
arr[2] = 'JS'

console.log("FrontEnd _Tech : " + arr);


//Example 4 : Using Array.of()

let nums = Array.of(10,20,30)

console.log(nums);

// Example 5 : Using Array.from()

let data = 'Santha'

let result = Array.from(data)

console.log(result);


//Example 6 : Using Array.from()

let arr1 = []

for(let i = 1; i <= 10; i++){
    arr1.push(i)
}
console.log(arr1);


//Example 7 : Create Array with Default Values

let array = new Array(5).fill(9)
console.log(array);
