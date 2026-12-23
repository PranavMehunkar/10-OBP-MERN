function getUser(callback) {

    setTimeout(() => {
        console.log("User details fetched");

        callback();
    }, 1000);

}

function getOrders(callback) {

    setTimeout(() => {
        console.log("Orders fetched");

        callback();
    }, 1000);

}

function getOrderDetails() {

    setTimeout(() => {
        console.log("Order details fetched");
    }, 1000);

}

getUser(() => {

    getOrders(() => {

        getOrderDetails();

    });

});