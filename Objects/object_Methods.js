// /*
//     Object.keys():
//         Syntax:
//             object.keys(objectName)
// */

// // Example 1 : 

// let person = new Object()
// person.name = 'Santha'
// person.age = 21
// person.dept = 'IT'

// let data = Object.keys(person)
// console.log(data);

// //Example 2 : Loop through Keys

// let person1 = new Object()
// person1.name = 'Santha'
// person1.age = 21
// person1.dept = 'IT'

// let data1 = Object.keys(person1)
// for(let key of data1){
//     console.log(key)
// }

// /*
//     Object.values():
//         Syntax:
//             object.values(objectName)
// */

// //Example1:

// let person3 = new Object()
// person3.name = 'Santha'
// person3.age = 21
// person3.dept = 'IT'

// let data2 = Object.values(person3)
// console.log(data2);

// //Example 2:

// let marks = {
//     maths : 90,
//     physics : 80,
//     chemistry : 70
// }

// let data3 = Object.values(marks)

// total = 0
// for(let val of data3){
//     total += val
// }

// console.log('Total =',total);



// /*
//     Object.entries():
//         Syntax:
//             object.entries(onjectName)
// */

// //Example 1:

// let user = new Object

// user.name = 'santha'
// user.age = 21
// user.phone = 6374700748

// let value  = Object.entries(user)

// console.log(value);


// // Example 2: Convert Object to Array

// let obj = {
//     a : 2,
//     b : 5
// }
// let change = Object.entries(obj)
// console.log(change);
 


// /*
//     Object.assign():
//         Syntax:
//             object.assign(target,source1,source2,...)

// */

// // Example 1: Copy One Object to Another

// let source = {
//     name : 'Santha',
//     age : 21,
// }

// let target = {}

// Object.assign(target,source)

// console.log(target);


// // Example 2 :Merge Multiple Objects

// let obj1 = {
//     a:1,
//     b:2
// }
// let obj2 = {
//     c:3,
//     d:4
// }
// let obj3 = {
//     e:5,
//     f:4
// }

// let merged = Object.assign({},obj1,obj2,obj3)
// console.log(merged);

// /*
//      Object.hasOwnProperty()
//         syntax:
//             objectName.hasOwnProperty('key')
// */

// //Examle 1:

// let sources = {
//     name : 'Santha',
//     age : 21
// }
// console.log(sources.hasOwnProperty('name'));
// console.log(sources.hasOwnProperty('city'));


// /*
//      Object.freeze()
//         Syntax:
//              Object.freeze(objectName)
// */

// let freeze_val = {
//     name : 'Santha',
//     age : 21,
//     dept : 'IT'
// }

// let unchangeabled = Object.freeze(freeze_val)

// // Update  => not updated

// freeze_val.age = 22

// console.log(freeze_val);


// /*
//     delete Operator
//     Syntax:
//         delete.objectName.propertyName
//                                 or
//         delete.objectName['propertyName']
// */

// let user2 = {
//     name : 'Kanna',
//     age : 22,
//     from : 'Vellore'
// }

// delete user2.from

// console.log(user2);


// //Example 2: Delete Property Inside Loop

// let value = {
//     a : 10,
//     b : 30,
//     c : 50
// }

// for (let val in value){
//     if( val === 'b'){
//         delete value[val]
//     }
// }

// console.log(value);

// /*
//      1.Object Property Shorthand:

// */

// //Example 1: Normal Way (Old Method)

// let name = 'Santha'
// let age = 21

// let change = {
//     name : name,
//     age : age
// }

// console.log(change);


// //Example 2 : Shorthand Way (ES6)

// let name1 = 'Kanna'
// let agee = 20

// let change1 = {
//     name1,
//     agee
// }

// console.log(change1);

// //Example 3 :With Function Return

// function createUser(name,role){
//     return{
//         name,
//         role
//     }
// }

// console.log(createUser('Santha','IT'))

// /*
//     Computed Property Names
//        Syntax:
//            let obj = {
//                [expression]: value
//            };
// */

// //Example 1:Using Variable as Key

// let key = 'Name'

// let person5 = {
//     [key] : 'Santha'
// }
// console.log(person5);

// //Example 2 : Computed Property Names

// let field = 'Age'

// let computed = {
//     ['User_' + field] : 22
// }

// console.log(computed);


// // Example 3: Inside Function (Dynamic Object)

// function createUser(key,value){
//     return{
//         [key] : value
//     }
// }
// console.log(createUser('role','developer'));


// /*
//     Spread Operator for Cloning
//         Syntax:
//             let newObject = { ...oldObject };

// */

// //Example 1:Basic Object Cloning

// let person6 = {
//   name: "Santha",
//   age: 22
// };

// let copy = { ...person6 };

// console.log(copy);


// // Example 2: Modify Cloned Object

// let person = {
//   name: "Santha",
//   age: 22
// };

// let copy = { ...person };

// copy.age = 30;

// console.log(person); // original
// console.log(copy);   // modified