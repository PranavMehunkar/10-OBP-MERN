function promisify(originalFunction) {
    return function(...args) {
        return new Promise((resolve, reject) => {
            originalFunction(...args, (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            });

        });
    };

}

function getUser(a,b,callback) {
    setTimeout(() => {
        console.log("User details fetched");
        let isError=true;
        if(isError)
            callback("This is an error",null);
        else
            callback(null,[a,b]);
    }, 1000);
}

let promiseGetuser=promisify(getUser);
console.log(promiseGetuser);

promiseGetuser(2,3)
.then((result)=>{
    console.log(result);
})
.catch((error)=>{
    console.log(error);
})

