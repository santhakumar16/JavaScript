/*
    Inheritances:
        Syntax:
            class parentClass{
                constructor (parameter){
                    this.property = values
                        parents property
                }
            }
            class childClass extends parentClass{
                constructor(){
                    child property
                }
            }
*/


// //Basic Inheritances

// class Animal{
//     speak(){
//         console.log('Animal makes sound');
//     }
// }
// class dog extends Animal{}

// let d = new dog()
// d.speak()

// Using super()

class parent{
    constructor (name){
        this.name = name
    }
}
class child extends parent{
    constructor (name,course){
        super(name)
        this.course = course
    }
}

let s1 = new child('Santha','JavaScript')

console.log(s1.name);
console.log(s1.course);
