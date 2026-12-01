/* Create a faulty calculator using JavaScript

This faulty calculator does following:
1. It takes two numbers as input from the user
2. It perfoms wrong operations as follows:

+ ---> -
* ---> +
- ---> /
/ ---> **

It performs wrong operation 10% of the times

*/

// HARRY SOLUTION
let random = Math.random()
console.log(random)
let a = prompt("Enter first number")
let c = prompt("Enter operation")
let b = prompt("Enter second number")

let obj = {
    "+": "-",
    "*": "+",
    "-": "/",
    "/": "**",
}



if (random > 0.1) {
    // Perform correct calculation
    console.log(`The result is ${a} ${c} ${b}`)
    alert(`The result is ${eval(`${a} ${c} ${b}`)}`)

}

else {
    // Perform wrong calculation
    c = obj[c]
    alert(`The result is ${eval(`${a} ${c} ${b}`)}`) 

}
//  MY SOLUTION
// if (Math.random() < 0.1) {
//     function sum(a, b) {
//         return (a - b)
//     }
//     function sub(a, b) {
//         return (a / b)
//     }
//     function mul(a, b) {
//         return (a + b)
//     }
//     function div(a, b) {
//         return (a ** b)
//     }
// }
// else {
//     function sum(a, b) {
//         return (a + b)
//     }
//     function sub(a, b) {
//         return (a - b)
//     }
//     function mul(a, b) {
//         return (a * b)
//     }
//     function div(a, b) {
//         return (a / b)
//     }

// }

// console.log(sum(10, 5))
// console.log(sub(10, 5))
// console.log(mul(10, 5))
// console.log(div(10, 5))