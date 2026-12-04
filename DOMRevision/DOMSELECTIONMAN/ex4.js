let img=document.getElementById('productImage');
let src=img.getAttribute('data-price');
console.log(src);

img.setAttribute('alt',"Premium Running Shoes");
console.log(img.getAttribute('alt'));

img.setAttribute('src','https://images.pexels.com/photos/12210270/pexels-photo-12210270.jpeg');

let class1=img.getAttribute('class');
img.setAttribute('class','p');
console.log(img);

// we will read the old class -> it will be string

// then we can add new class name at the end of this same string with space -> then
// we can set new attribute to this string

// let s=class1;

// s+=' ';
// s+='img1';
// s='c1 img1'

// setAttribute('class',s);

let s=img.getAttribute('class');
s+=' ';
s+='img1';
img.setAttribute('class',s);
console.log(img);

console.log(img.className);
