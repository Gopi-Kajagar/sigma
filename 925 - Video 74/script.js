 let button = document.getElementById("btn");

 // List of all mouse events 
// https://developer.mozilla.org/en-US/docs/Web/API/Element#mouse_events

 button.addEventListener("mouseover", ()=>{
        document.querySelector(".box").innerHTML = "<b> Yayy you were clicked</b> enjoy your click"
        
})

button.addEventListener("contextmenu", ()=>{
        alert("Dont hack us by right click  please")
        
})

button.addEventListener("keydown", (e)=>{
        console.log(e,e.key,e.keyCode)
        
})