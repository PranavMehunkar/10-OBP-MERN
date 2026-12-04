let con=document.querySelector(".product");
console.log(con);

let data=con.getAttribute("data-category");
console.log(data);

let img=document.getElementById('productImage');
let src=img.getAttribute('src');
console.log(src);

let alt=img.getAttribute('alt');
console.log(alt);

let p=document.getElementById('price');
let price=p.getAttribute('data-price');
console.log(price);

img.setAttribute("alt","Premium Gaming Laptop");
console.log(img);

p.setAttribute("data-price","85000")
console.log(p);

con.setAttribute("data-category","computers")
console.log(con);

let updated=con.getAttribute('price');
updated+=' '
updated+='p'
con.setAttribute('price',updated)
console.log(con);