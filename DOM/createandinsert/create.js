// let myNewElement=document.createElement('tagName') -> you can create an element live using js

// parentName.appendChild(myNewElement); / adding at the end

// document.insertedBefore(the newnode,reference node) // here add an element just before another
// chile element inside a parent

// parentName.append(multiple childs also you can give a string give them comma separated); // add
// // elements at the end of child list

// parentName.prepend(multiple childs or strings comma separated) // add elements at the top of child
// // lists

// elementName.remove() // element name is the name of variable in which you selected the element
// // that you wants to remove

// parentName.removeChild(childName); // remove child using parent name

let pbutton=document.getElementsByClassName('btnp')[0];

let rbutton=document.getElementsByClassName('btnr')[0];

let sbutton=document.getElementsByClassName('btns')[0];

let countElement=document.getElementsByClassName('val')[0];

let eDiv=document.getElementById('ev');
let hend=document.getElementById('hend');

let nameinput=document.getElementById('name');

let myform=document.getElementById('myform');
let formbutton=document.getElementById('mybutton');

let formCity=document.getElementById('city')

myform.addEventListener('submit',function(event){
    event.preventDefault();
    const formData=new FormData(event.target);
    const data=Object.formEntries(formData.entries());

    console.log(data);
    alert(`${data.userName} You are successfully logged in city ${formCity.value}`);
})

pbutton.addEventListener('click',function(){

    console.log(nameinput);
    console.log(nameinput.value);
    console.log('+ is working');

// your countElement here is not a number ok its an object so you cannot insert increase its
// value

let countValue=countElement.textContent;
console.log(countValue);
countValue=Number(countValue);

// delete steps
let childh6=document.querySelector('#ev h6')
if(childh6)
{
    eDiv.removeChild(childh6);
}

let myNewElement=document.createElement('h6');
myNewElement.textContent=countValue;

countValue=countValue+1;
countElement.textContent=countValue;
// eDiv.prepend(myNewElement,'This was just before update');

console.log(countElement);
console.log(eDiv);
console.log(eDiv.children);
eDiv.insertBefore(myNewElement,hend);
});

rbutton.addEventListener('click',function(){
    console.log('r is working');
})

sbutton.addEventListener('click',function(){
    console.log('s is working');
})