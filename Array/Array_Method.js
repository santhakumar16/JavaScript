/*
    Array Method;
*/

// 1. push()
let arr = [1,2]
arr.push(3)
console.log(arr);


// 2.pop()
let arr1 = [1,2,3,4,5]
arr1.pop()
console.log(arr1);

// 3.unshift()
let arr2 = [1,2,3,4,5]
arr2.unshift(0)
console.log(arr2);

// 4. shift()

let arr3 = [0,1,2,3]
arr3.shift()
console.log(arr3);

// 5.Length

let arr4 = [1,1234,123]
console.log(arr4.length);

// 6.indexOf()
let arr5 = [1,2,3,4,5,6]
let result = arr5.indexOf(5)
console.log(result);

// 7.LastIndexOf()

let arr6 = [1,2,3,4,5,6]
console.log(arr6.lastIndexOf(5));

// 8.includes()

let arrr = [1,2,3,4,5,6]
console.log(arrr.includes(5));

/* 9.slice()
    Syntax:
        array.slice(startIndex, endIndex)
*/

let array = [1,2,3,4]
console.log(array.slice(1,3));

/* 10.splice()
    Syntax:
        array.splice(startIndex, deleteCount, newElement)
*/

let arra = [1,2,3]
console.log(arra.splice(1,1));

/*
    11.join()
*/

let arr_join = ['S',' K']
console.log(arr_join.join('🖤'));
