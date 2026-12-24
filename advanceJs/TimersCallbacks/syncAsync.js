console.log("1");

let timerId1=setTimeout(function ()
{
    console.log("2");
},
7000);
clearTimeout(timerId1);

// function f()
// {
//     const start = Date.now();
//     while (Date.now() - start < 6000) {
//     // Doing nothing, just hogging the single thread
//     }

// }

// f();
console.log("3");
console.log("4");

setTimeout(function ()
{
    console.log("5");
},
2000);