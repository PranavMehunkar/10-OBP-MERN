let my1stpromise=new Promise(
    (resolve,reject)=>{
    setTimeout(() => {

        let isSuccess = true;

        if (isSuccess) {
            console.log("now my resolve runned");
            resolve("Data received");
        } else {
            reject("Unable to receive data");
        }

    }, 4000);
    }
);

console.log(my1stpromise);

// function sub(smaNumber,capNumber)
// {
//     return capNumber-smaNumber;
// }

// sub(20,10);