// /*
//     CallBack Function:
//         A javascript is a single threaded ,so callback is used to handled asynchronous operations
// */

// //synchronous callback:

// function message(name, callback) {
//     console.log('Hello ' + name);
//     callback()
// }
// function bye() {
//     console.log('GoodBye');
// }

// message('Santtha', bye)

// //Asychronous :

// console.log('Start');

// setTimeout(function () {
//     console.log('This runs after 2 seconds');
// }, 2000)
// console.log('End');



// /*
//     2. Callback Hell (Pyramid of Doom):
//         Nested callbacks can become hard to read and maintain.
// */

// //Examples of Callback Hell:

// function task1(callback){
//     setTimeout(()=>{
//         console.log('Task 1')
//         callback()
//     },2000)
// }
// function task2(callback){
//     setTimeout(()=>{
//         console.log('Task 2')
//         callback()
//     },5000)
// }
// function task3(callback){
//     setTimeout(()=>{
//         console.log('Task 3')
//         callback()
//     },6000)
// }
// function task4(callback){
//     setTimeout(()=>{
//         console.log('Task 4')
//         callback()
//     },3000)
// }
// task1(()=>{
//     task2(()=>{
//         task3(()=>{
//             task4(()=>{
//             })
//         })
//     })
// })


