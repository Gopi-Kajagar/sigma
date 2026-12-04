console.log("gopi is a hacker")
console.log("harry is a hecker")

setTimeout(() => {
    console.log(" I am inside settimeout")
    
}, 3000);
setTimeout(() => {
    console.log(" I am inside settimeout 2")
    
}, 2000);

console.log("the end")

const callback = (arg) =>{
    console.log(arg)

}
const loadScript = (src, callback)=>{
    let sc = document.createElement("script");
    sc.src = src;
    sc.onload = callback("gopi")
    document.head.append(sc)
}

loadScript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.2/prism.min.js", callback)