let btn=document.getElementById("notifyBtn");
btn.addEventListener('click',function(){
    console.log("Notification requested");
})
btn.addEventListener('click',function(){
    console.log("Preparing notification");
})


btn.addEventListener('click',function(){
    let out=document.getElementById("output")
    out.textContent="You have a new notification!";
})