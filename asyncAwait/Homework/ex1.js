//Q1
function getEmployee(){
    return new Promise(
        (resolve,reject)=>{
            setTimeout(
                function(){
                    resolve({
                        Name:"Amit",
                        BasicSalary:30000,
                        Bonus:5000
                    })
                },2000
            )
        })
}

async function calculateSalary(){
    try{
        let employee=await getEmployee();
        let tot=(employee.BasicSalary+employee.Bonus);
        console.log("Amit",tot)
    }
    catch(error){
        console.log(error)
    }
}

calculateSalary();

//Q2
async function test() {
    return 50;
}

console.log(test());

async function test() {
    return Promise.resolve(100);
}

test().then((result) => {
    console.log(result);
});

async function test() {
    const a = await 10;
    const b = await 20;

    return a + b;
}

console.log(test());

async function getValue() {
    return 100;
}

async function calculate() {
    const result = await getValue();

    return result * 2;
}

calculate().then(console.log);

//Q3
function getProductPrice(){
    return new Promise(
        (resolve,reject)=>{
            setTimeout(
                function(){
                    resolve({
                        Price:2000
                    })
                },1000
            )
        })
}

function getDeliveryCharge(){
    return new Promise(
        (resolve,reject)=>{
            setTimeout(
                function(){
                    resolve({
                        Charge:100
                    })
                },2000
            )
        })
}


function getDiscount(){
    return new Promise(
        (resolve,reject)=>{
            setTimeout(
                function(){
                    resolve({
                        Discount:300
                    })
                },1000
            )
        })
}

async function calculateFinalPrice(){
    let productPrice=await getProductPrice();
    console.log(productPrice);
    let deliveryCharge=await getDeliveryCharge();
    console.log(deliveryCharge);
    let discount=await getDiscount();
    console.log(discount);
    
    let finalAmt=(productPrice.Price+deliveryCharge.Charge-discount.Discount);
    console.log(finalAmt);
}

calculateFinalPrice();