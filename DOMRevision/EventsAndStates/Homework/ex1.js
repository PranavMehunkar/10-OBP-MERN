let pass=document.querySelector("#password");
let btn=document.querySelector("#showBtn");
console.log(pass);
console.log(btn);

btn.addEventListener('click',function(event){
    console.log("Button was clicked");
    pass.setAttribute("type","text")
    console.log(pass);
    pass.setAttribute("type","password")
    console.log(pass);
    if(pass.type==="password"){
        pass.type="text"
        showBtn.textContent="Hide Password"
    }
    else{
        pass.type="password"
        showBtn.textContent="Show Password"
    }
})

