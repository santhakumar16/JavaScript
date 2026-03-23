/*
    For loop
*/

let arr = [1, 20, 3, 40, 5]
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}


/*
    For...Of loop
*/

let arr1 = [10, 20, 30, 410]

for (let val of arr1) {
    console.log(val);
}


/*
    For ...in loop
*/

let arr2 = ['santha', 21, 'Dept']

for (let value in arr2) {
    console.log(value, arr2[value]);
}

/**
    ForEach()
 */

let a = [12, 45, 721, 34]

let res = a.forEach(function (num) {
    console.log(
        num + 10);
})


/*
    Array of Objects in JavaScript:
        Syntax:
            let arrayName = [
            {key1 : value1, key2 : value2},
            {key1 : value1, key2 : value2},
            ]
*/

let students = [
    {
        name : 'Santha',
        age : 21,
    }
    ,{
        dept : 'IT',
    }
]

console.log(students[0],students[1]);
console.log(students);

/*
    Array of Objects in JavaScript
*/

let arr_obj = [
    {
        name : 'santha',
        age : 21
    },
    {
        dept : 'IT',
        goal : 'developer'
    }
]

// for (let val of arr_obj){ // show data
//     console.log(val);
// }

        // OR

arr_obj.forEach(element => {
    console.log(element.name);
});

        // OR

arr_obj.forEach(el => {
  if ('name' in el) {
    console.log(el.name)
  }
});

