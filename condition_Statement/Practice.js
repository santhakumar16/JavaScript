/*
    Task 1 — Positive, Negative or Zero:
*/

let num = 0
if(num > 0){
    console.log('Positive');
}
if(num < 0){
    console.log('Negative');
}
if(num === 0){
    console.log('Zero');
}


/*
     Task 2 — Pass or Fail
 */

let marks = 30

if(marks >= 50){
    console.log('Pass');
}
else{
    console.log('Fail');
}

/*
    Task 3 — Even or Odd
*/

let isCheck = 10

if(isCheck % 2 === 0){
    console.log('Even');
}
else{
    console.log('Odd');
}


/*
    Task 5 — Simple Login System:
*/

let username = 'admin'
let passWord = '1234'

if(username === 'admin' && passWord === '1234'){
    console.log('login Sucessful');
}
else{
    console.log('Invalid Username or Password');
}


/*  
    Task 6 - Salary Bonus System:
*/

let salary = 30000
let experience = 8

if (experience < 1){
    console.log('No Bonus');
}
else if( experience >=1 && experience < 3){
    console.log('Bonus = 5%');
}
else if( experience >= 3 && experience <5){
    console.log('Bonus = 10%');
}
else{
    console.log('Bonus = 15%');
}


/*
    Task 2 — Electricity Bill Calculation:
*/

let units = 500

if(units >= 0 && units < 100){
    console.log('₹2 per unit');
}
else if( units > 100 && units < 200){
    console.log('₹5 per unit');
}
else if( units > 200 && units < 500){
    console.log('₹7 per unit');
}
else{
    console.log('₹10 per unit');
}

/*
    Task 3 — ATM Withdrawal System (Code):
*/
let balance = 5000
let Withdrawal = 2000

if(Withdrawal > balance){
    console.log('Insufficant Balance');
}
else if(Withdrawal % 100 !== 0){
    console.log('Enter amount in multiple of 100');
}
else{
    console.log('Transaction Successfully');
}

/*
    Task 4 — Login Role System (Code)
*/

let userName = 'Santha'
let password = '1234'
// let role = 'admin'
let role = 'user'

if(userName === 'Santha' && password === '1234' && role === 'admin'){
    console.log('Welcome Admin');
}
else if (userName === 'Santha' && password === '1234' && role === 'user'){
    console.log('Welcome User');
}
else{
    console.log('Invalid Credentials');

}

/*
    Task 5 - Bank Withdrawal Check
    Nested - If
*/

let balance2 = 5000
let Withdrawal2 = 2000

if (Withdrawal2 <= balance2) {
    if (Withdrawal2 % 100 !== 0) {
        console.log('Enter amount in multiple of 100');
    }
    else {
        console.log('Transaction Successfully');
    }
}
else {
    console.log('Insufficant Balance');
}

/*
    Task 5 - Login + OTP Verification
*/

let usernameOTP = 'Santha'
let passWordOTP = '1234'
let OTP = 143143
let EnterOTP = 143143

if (usernameOTP === 'Santha' && passWordOTP === '1234'){
    if (EnterOTP === OTP){
        console.log('Login Successful');
    }
    else{
        console.log('Invalid OTP');
    }
}
else{
    console.log('Invalid UserName or Password');
}

/*
    Task 6 - Shopping Discount + Membership:
*/

let amount = 5000
let ismember = true

if (amount > 5000){
    if (ismember){
        console.log('You get 30% discount');
    }
    else{
        console.log('You get 20% discount');
    }
}
else{
    console.log('No Discount');
}


/*
    Task 7 - Task 4 — Shopping Discount + Membership + Coupon:
        Nested If
*/

let amount1 = 6000
let ismember1 = true
let hasCoupon1 = false

if (amount1 > 5000) {
    if (ismember1) {
        if (hasCoupon1) {
            console.log('40% discount');
        }
        else {
            console.log('30% discount');
        }
    }
    else {
        console.log('20% discount');

    }
}
else {
    console.log('No Discount');

}


/*
    Task 8 - Calculator:
        Switch
*/

let a = 10;
let b = 5;
let operator = '/';

switch (operator) {
    case "+":
        console.log(a + b);
        break;
    case "-":
        console.log(a - b);
        break;
    case "*":
        console.log(a * b);
        break;
    case "/":
        console.log(a / b);
        break;
    default:
        console.log('Invalid Operator');
        break;
}

/*
    Task 9 - Traffic Signal🚦:
        Switch
*/

let color = 'red'

switch (color){
    case 'red':
        console.log('Stop');
        break
    case 'yellow':
        console.log('Get Ready');
        break
    case 'green':
        console.log('Go');
        break
    default:
        console.log('Invalid Signal');
}

