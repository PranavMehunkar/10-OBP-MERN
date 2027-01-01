// //Q1
// function verifyDocuments(){
//     return new Promise(
//         (resolve,reject)=>{
//             setTimeout(
//                 function(){
//                     resolve("Documents verified")
//                 },2000
//             )
//         }
//     )
// }

// function verifyPayment(){
//     return new Promise(
//         (resolve,reject)=>{
//             setTimeout(
//                 function(){
//                     resolve("Payment verified")
//                 },3000
//             )
//         }
//     )
// }

// function confirmAdmission(){
//     return new Promise(
//         (resolve,reject)=>{
//             setTimeout(
//                 function(){
//                     resolve("Admission process completed")
//                 },1000
//             )
//         }
//     )
// }

// async function admissionProcess(){
//     let documents=await verifyDocuments();
//     console.log(documents);
//     let payment=await verifyPayment();
//     console.log(payment);
//     let admission=await confirmAdmission();
//     console.log(admission);
//     console.log("Admission confirmed")
// }

// admissionProcess();

// //Q2
// function placeOrder() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             let order = {
//                 orderId: 101,
//                 food: "Pizza",
//                 quantity: 2
//             };

//             resolve(order);
//         }, 1000);
//     });
// }

// function prepareFood(order) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             order.status = "Prepared";
//             resolve(order);
//         }, 2000);
//     });
// }

// function deliverFood(order) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             order.status = "Delivered";
//             resolve(order);
//         }, 3000);
//     });
// }

// async function foodOrderingProcess() {

//     console.log("Food Ordering Process Started");

//     let order = await placeOrder();
//     console.log("Order Placed:", order);

//     let preparedOrder = await prepareFood(order);
//     console.log("Food Prepared:", preparedOrder);

//     let deliveredOrder = await deliverFood(preparedOrder);
//     console.log("Food Delivered:", deliveredOrder);

//     console.log("---------------------------");
//     console.log("Final Order Details:");
//     console.log(deliveredOrder);
// }

// foodOrderingProcess();

//Q3
function operationA() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Operation A completed");
        }, 2000);
    });
}

function operationB() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Operation B completed");
        }, 3000);
    });
}

function operationC() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Operation C completed");
        }, 1000);
    });
}

async function executeOperations() {

    let startTime = Date.now();

    console.log("Execution Started");

    let resultA = await operationA();
    console.log(resultA);

    let resultB = await operationB();
    console.log(resultB);

    let resultC = await operationC();
    console.log(resultC);

    let endTime = Date.now();

    let totalTime = (endTime - startTime) / 1000;

    console.log("-------------------------");
    console.log("Total Execution Time:", totalTime, "seconds");
}

executeOperations();