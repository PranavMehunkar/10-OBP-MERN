function stepOne() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Step One Completed");
        }, 1000);
    });
}

function stepTwo() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Step Two Failed");
        }, 1000);
    });
}

function stepThree() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Step Three Completed");
        }, 1000);
    });
}


stepOne()

    .then((result) => {
        console.log(result);
        return stepTwo();
    })

    .then((result) => {
        console.log(result);
        return stepThree();
    })

    .then((result) => {
        console.log(result);
        console.log("All Steps Completed!");
    })

    .catch((error) => {
        console.log("Error:", error);
    });
