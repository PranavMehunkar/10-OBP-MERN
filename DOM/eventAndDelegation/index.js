console.log("worked");

let pc2=document.getElementById('pc2');
let par=pc2.parentElement;

par.addEventListener('click',function(event){
    console.log('parent was clicked capturing');
    console.log(event.target);
    console.log(event.currentTarget);
},true); // capturing

par.addEventListener('click',function(event){
    console.log('parent was clicked bubbling');
}) // bubbling

pc2.addEventListener('click',function(event){
    console.log('child was clicked capturing');
    // console.dir(event.target);
    if(xyz)
        event.stopPropagation();
},true)

pc2.addEventListener('click',function(event){
    console.log('child was clicked bubbling');
    // console.dir(event.target);
    // event.stopPropagation();
})


document.addEventListener('keydown',function(event){
    event.preventDefault();
    console.log(event.repeat)
    // myset.add(event.key);
    // console.log(event.ctrlKey)
    // console.log(event.shiftKey)
    // console.log(event.altKey)
    // console.log(event.metaKey)
    // if(event.ctrlKey && event.key.toLocaleLowerCase()==='s')
    // {
    //     console.log("yes we pressed ctrl+s");
    //         alert("YOU TRIED TO SAVE THIS PAGE");
    // }
    let a=false;
    let b=false;

    for(let x of mykeyset)
    {
        if(x==='a')a=true;
        if(x==='b')b=true;
    }

    if (a && b)
    {
        console.log('yes we have a and b pressed');
    }
});

document.addEventListener('keyup',function(event){
    mykeyset.delete(event.key.toLocaleLowerCase());

});

pc2.addEventListener('mousedown',function(event){
    console.log('mouse was clicked');
});

pc2.addEventListener('mouseup',function(event){
    console.log('mouse click ended');
});

document.addEventListener('mousemove',function(event){
    // console.log('mouse is moving');
    console.log(event.clientX,
        event.clientY,
        event.pageX,
        event.pageY);
});

// any event have 3 stages (phase)

// capturing -> going to target from outer most ancestor 1st this will occur, for triggering
// event listener in this phase use true as 3rd parameter

// bubbling -> going from target to outermost ancestor back 3rd this will occur

// and target -> time when my event is at the target 2nd this will occur

// target -> give me the target element that is on which the event was triggered
// and currentTarget -> give me the current element at which my event is

// if you added event.stopPropagation(); any where your event propogation will stop at that point