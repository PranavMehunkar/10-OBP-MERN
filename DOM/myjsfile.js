console.log("Yes my js file is working fine");

const myh1=document.getElementById("title");

console.dir(myh1.innerHTML);

myh1.innerHTML='<a href="https://www.google.com">Rajat</a>';
console.dir(myh1.style.color);
myh1.style.color="red";
console.log(window);