/*
    Class:
        Syntax:
            class ClassName{
                constructor (parameter){
                this.property = value
                }

                methodName(){
                }
            }
*/

// Example 1: Basic Class

class person{
    constructor (name,age){
        this.name = name;
        this.age = age
    }
}

let p1 = new person('Santha',21)
console.log(p1.name);
console.log(p1.age);


// Example 2 : Class with Method:\


class Student{ 
    constructor(name,age){
        this.name = name;
        this.age = age
    }
    greet(){
        console.log('Hello '+ this.name + ' I am ' + this.age + ' year old');
    }
}

let p2 = new Student('Kanna',22)
p2.greet()


// Another Example:

class BankAccount {
    constructor (name , balance){
        this.name = name;
        this.balance = balance
    }

    deposit(amount){
        this.balance += amount 
        console.log('New Balance ' + this.balance);
    }
}

let p3 = new BankAccount('Santha',1000)

p3.deposit(500)

