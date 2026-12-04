let btn=document.getElementById('likeBtn');
btn.textContent="click here";

btn.addEventListener('click',function(event){
    console.log("Like button was clicked");
    let p=document.getElementById('message');
    p.textContent="You liked this post!";
    btn.textContent="Liked";
})



btn.addEventListener('click',f2);

// btn.onclick=function(){
//     console.log("Like button was clicked");
//     let p=document.getElementById('message');
//     p.textContent="You liked this post!";
//     btn.textContent="Liked";
// }

function f2(event)
{
    console.log("this is my f2");
}


btn.onclick=f2;

document.querySelector('h2').textContent="This is my demo";