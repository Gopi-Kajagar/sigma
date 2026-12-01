

// let newArr = []
// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     // console.log(element);
//     newArr.push(element ** 2);
// }

// let newArr=arr.map((e,index,arr) => {
//     return e ** 2;

// })

// console.log(newArr);
let arr = [1,13,5,7,11];
// console.log(arr.filter(greater_than_5));

// function greater_than_5(element) {
//     return element > 5;
// }

const greaterThanSeven = (element) => {
    if(element > 7){
        return true;
    }       
    return false;
}
console.log(arr.filter(greaterThanSeven));
    
let arr2 = [1,2,3,4,5];
const red=(a,b) => {
    return a*b;
}
console.log(arr2.reduce(red));