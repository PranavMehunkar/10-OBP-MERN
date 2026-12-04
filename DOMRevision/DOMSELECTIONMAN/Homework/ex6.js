let head=document.getElementById("heading");
head.textContent="My Online Store";
console.log(head);

let allprod=document.querySelectorAll(".product");
console.log(allprod);

console.log(allprod.length);

let att=document.getElementsByClassName("product")
let secprod=att[1].getAttribute("data-category");
console.log(secprod);

let third=document.querySelectorAll(".price");
let thirdprod=third[2].getAttribute("data-price");
console.log(thirdprod);

let first=document.getElementsByClassName("product");
first[0].className="product featured";
console.log(first);

third[2].setAttribute("data-price","13500");
console.log(third);

let allprods=document.querySelectorAll(".product h3");
allprods[1].textContent="Wireless Mouse";

let sum=document.getElementById("summary");
sum.innerHTML="<h3>Dashboard Summary</h3> <p>All products loaded successfully.</p> <span class=badge>Store Active</span>";

console.log(allprod.length);

console.log(first[0].className);

console.log(third[2].getAttribute("data-price"));
