 class BankAccount {
    #balance;

    constructor(accountHolder,accountNumber,balance){
        this.accountHolder=accountHolder;
        this.accountNumber=accountNumber;
        this.#balance=balance;
    }

    deposit(amount)
    {
        if(amount<=0) return "Enter valid amount";
        return this.#balance+=amount;
    }

    withdraw(amount)
    {
        if(amount>this.#balance) return "Less balance";

        return this.#balance-=amount;
    }

    getBalance()
    {
        return this.#balance;
    }

    displayDetails()
    {
        return `Name of account holder is ${this.accountHolder} & account number is ${this.accountHolder}`;
    }
}

        let acc1=new BankAccount("Rahul",12345,100);
        let acc2=new BankAccount("Pranav",23456,200);
        let acc3=new BankAccount("Anway",34567,300);

        acc1.deposit(100);
        acc1.withdraw(200);

        acc2.deposit(200);
        acc2.withdraw(100);

        acc3.deposit(300);
        acc3.withdraw(200);

        console.log(acc1.getBalance());
        console.log(acc2.getBalance());
        console.log(acc3.getBalance());