/* create a faulty calculator using java script
This faulty calculator does following:
1. It takes two numbers as input from the user
2. It performs wrong  operations as follows;
+ ----> -
* ----> +
- ----> /
/ ----> **

It performs wrong operation 10% of the times
*/
a=4
b=3

// function falutycalculator(a,b) {
    if(a+b){
        console.log(a-b)
    }
    else if (a*b) {
        console.log(a+b)
    }
    else if(a-b){
        console.log(a/b)
    }
    else if(a/b){
        console.log(a**b)
    }
    else{
        console.log("invalid")
    }
// }

// console.log(a+b);
console.log(a-b);
