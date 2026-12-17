class BankAccount {

    constructor(name, balance) {
        this.name=name;
        this.balance=balance;
    }

    // Create balance getter
    get getbalance()
    {
        return this.balance;
    }

    // Create balance setter
    set setbalance(addamount)
    {
        if(addamount>=0)
        {
            this.balance+=addamount;
        }
        else{
            console.log("Enter a valid amount");
        }
    }

    // Create deposit() method
    deposit(amount)
    {
        this.balance+=amount;
    }

    // Create withdraw() method
    withdraw(amount)
    {
        if(this.balance>=amount)
        {
            this.balance-=amount;
            console.log("Amount withdrawn");
        }
        else 
        {
            console.log("Your balance is less than amount");
        }
    }
}

// Create multiple accounts
let acc1=new BankAccount("Rahul",100);
let acc2=new BankAccount("Pranav",200);
let acc3=new BankAccount("Anway",300);

// Perform deposits and withdrawals
acc1.deposit(200);
console.log(acc1.getbalance);

acc2.withdraw(100);
console.log(acc2.getbalance);

// Access and update balance using the getter and setter
console.log(acc1.getbalance);
console.log(acc2.getbalance);

console.log(acc3.setbalance=500)
console.log(acc3.getbalance);