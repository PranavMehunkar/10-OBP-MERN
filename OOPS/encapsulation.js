class BankAccount {

    // Declare private balance
    #balance;

    constructor(name, accountNumber, balance) {
        this.name=name;
        this.#balance=balance;
        this.accountNumber=accountNumber;
    }

    // Create deposit() method
    deposit(amount)
    {
        this.#balance+=amount;
    }

    withdraw(amount)
    {
        if(amount>this.#balance) return "Less balance";

        this.#balance-=amount;
    }

    getBalance()
    {
        return this.#balance;
    }

}


// Create two accounts


// Perform transactions


// Display account balances