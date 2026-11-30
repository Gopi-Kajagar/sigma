
function nice(name) {
    console.log("hey " + name +  " you are nice")
    console.log("hey " + name +  " you are good")
    console.log("hey " + name +  " your t-shirt nice")
     console.log("hey " + name +  " your are amazing")
}

// nice("gopi")
// nice("santu")

function sum(a,b,c=3) {
    // console.log(a+b)
    return a+b+c
}
result1=sum(3,5)
result2=sum(5,5)
result3=sum(7,5,8)
console.log("the sum of these numbers is: ", result1)
console.log("the sum of these numbers is: ", result2)
console.log("the sum of these numbers is: ", result3)


const func1=(X)=>{
    console.log("hey i am an arrow function",X)

}
func1(1)
func1(46)
func1(51)
