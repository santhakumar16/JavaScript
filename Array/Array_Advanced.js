/*
    1.map() return a new array
*/

let numbers = [1,2,3,4,5]

let results = numbers.map( function(num1){
    return num1 * 2
});

console.log(results);

//Another Example:

let number = [1,2,3,4,5]
let result = number.map(function(num2){
    return num2 + 5
})

console.log(result);

/*
    2.filter() Returns a new array with matching elements  
*/

let arr_filter = [10,20,30,40,50]

let result1 = arr_filter.filter(num3 => num3 >= 20) // Arrow function

console.log(result1);

// Another Example:

let arr_fil = [1, 2, 3, 4, 5]

let res = arr_fil.filter(
    function (num4) {
        return num4 !== 4;
    }
)
console.log(res);


/*
    find() Return the first element that satisfies a condition.
*/

let arr_find = [10,20,3,40,50]

let res1 = arr_find.find(
    function(num5){
        return num5 > 20;
    }
)
console.log(res1);


/*
    findIndex() Return the index first element that matches the condition. 
*/

let arr_find_ind = [10,20,30,40,50]
let res2  = arr_find_ind.findIndex(
    function(num6){
        return num6 > 20;
    }
)
console.log(res2);

/*
    ForEach - It doesn't return new array.
*/

let arr_forEach = [1,2,3,4,5]

arr_forEach.forEach(
    function(num7){
        console.log(num7 * 3);   
    }
)

//Another Example:
let val = [1,2,3,4,5]

val.forEach(
    function(num8){
        console.log(num8 + 2);
    }
)

/*
    reduce() 
*/

let arr_reduce = [1,2,3,4,5]
let res_reduce = arr_reduce.reduce(
    function (total,value){
        return total + value
    },2)

console.log(res_reduce);

// Another Example;

let arr_red = [1,2,3,4]

let res_red = arr_red.reduce(
    function(t,v){
        return t * v
    }, 1  // Added initial value for safety
)
console.log(res_red);

/*
    concat()
*/

let arr1 = [1,2,3]
let arr2 = [3,4,5]

let res6 = arr1.concat(arr2)
console.log(res6);


// Another Example;

let arr3 = [5,6,7]
let arr4 = [8,9,0]

let res5 = arr3.concat(arr4)

console.log(res5);

/*
    Spread Operator
*/

let arr_SP = [1, 2];
let arr_SP1 =  [2, 4];

let result6 = [...arr_SP, ...arr_SP1];

console.log(result6);