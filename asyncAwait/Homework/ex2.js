//Q1
function withdrawMoney(amount){
    return new Promise(
        (resolve,reject)=>{
            setTimeout(
                function(){
                    amount=15000;
                    let balance=10000
                    if(amount<=balance){
                        resolve(balance-amount)
                    } 
                    else {
                        reject("Amount is greater than balance");
                    }
                },2000
            )
    })
}

async function handleWithdrawal(){
    try {
        let balance=await withdrawMoney();
        console.log(balance)
    }
    catch(error){
        console.log(error)
    }
    finally{
        console.log("Transaction process completed");
    }
}

handleWithdrawal();

//Q2
function login(username, password){
    return new Promise(
        (resolve,reject)=>{
            setTimeout(
                function(){
                    username="admin";
                    password=12345;
                    let u1="apmin";
                    let p1=12345
                    if(u1===username && p1===password){
                        resolve("Both credentials are correct")
                    } 
                    else {
                        reject("Either credential is incorrect");
                    }
                },1000
            )
    })
}

async function handleLogin(){
    try {
        let username=await login();
        console.log(username)
    }
    catch(error){
        console.log(error)
    }
    finally{
        console.log("Login process completed");
    }
}

handleLogin();

//Q3
function task1() {
    return Promise.resolve("Task 1 completed");
}

function task2() {
    return Promise.reject("Task 2 failed");
}

function task3() {
    return Promise.resolve("Task 3 completed");
}

async function executeTasks() {

    try {
        let result1 = await task1();
        console.log(result1);

        let result2 = await task2();
        console.log(result2);

        let result3 = await task3();
        console.log(result3);

    } 
    catch (error) {
        console.log("Error:", error);
    } 
    finally {
        console.log("All operations attempted");
    }
}

executeTasks();

//Q4
async function first() {
    console.log("A");

    throw new Error("Something went wrong");

    console.log("B");
}

async function second() {
    try {
        await first();
        console.log("C");
    }
    catch (error) {
        console.log("D");
    }
    finally {
        console.log("E");
    }

    console.log("F");
}

second();