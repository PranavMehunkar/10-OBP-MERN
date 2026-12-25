function getUser() {
    return new Promise((resolve,reject)=>{
        setTimeout(
            function(){
                let user={
                    name:"Rajat",
                    email:"rajatsingh@gmail.com"
                }
                resolve(user);
            },4000);
    })
}

function getOrders(user) {
    console.log(user);
    return new Promise((resolve,reject)=>{
        setTimeout(
        function(){
            let order={
                orderId:123,
                Item:"Kachori"
            }
        resolve(order);
    }, 2000);
    })
}

function getOrderDetails(order) {
    console.log(order);
    return new Promise((resolve,reject)=>{
        setTimeout(
        function(){
            let orderDetail={
                status:"delivered"
            }
        resolve(orderDetail);
    }, 2000);
    })
}

getUser()
.then(getOrders)
.then(getOrderDetails)
.then((orderdetail)=>{console.log(orderdetail)})
.catch((error)=>{console.log(error);})