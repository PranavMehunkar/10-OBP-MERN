class BankAccount {
    #balance;

    constructor(name, initialBalance) {
        this.name=name;
        this.#balance=initialBalance;
    }    

    // Create balance getter
    get getBalance()
    {
        return this.#balance;
    }
    
    // Create balance setter
    set setBalance(addamount)
    {
        if(typeof addamount==="number")
            this.#balance+=addamount;
        else{
            console.log("please add a valid number");
        }
    }

    // Create deposit() method
    deposit(addAmount)
    {
        this.#balance+=addAmount;
    }
    
    // Create withdraw() method
    withdraw(amount)
    {
        if(this.#balance>=amount)
        {
            this.#balance-=amount;
            console.log("amount withdrawn");
        }
        else
        {
            console.log("your amount is less than this");
        }
    }
}

// Create two bank accounts
let acc1=new BankAccount("Rajat",100);
let acc2=new BankAccount("Akash",1000);

// Perform transactions
console.log(acc2.getBalance);
acc1.deposit(200);
acc2.withdraw(400);

console.log();

// Display updated balances

