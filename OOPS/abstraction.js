class BankAccount {
  // Private properties: hidden from the outside world
  #balance = 0;
  #transactions = [];
  constructor(ownerName, initialDeposit) {
    this.owner = ownerName;
    if (initialDeposit > 0) {
      this.deposit(initialDeposit);
    }
  }

  // PUBLIC INTERFACE (Simple to use)
  deposit(amount) {
    if (amount <= 0) {
      console.log("Deposit must be positive.");
      return;
    }
    this.#balance += amount;
    // TODO 1: Call the private #logTransaction method to record "Deposited" and the amount
    this.#logTransaction("Deposited",amount)
       
  }

  withdraw(amount){
    if(amount>this.#balance)
    {
      // TODO 2
        this.#logTransaction("failed",amount);
        return "Insufficient Balance";
    }
    this.#balance-=amount;
    //TODO 3
    this.#logTransaction("withdrawal",amount);
  }

  checkBalance() {
    return `${this.owner}'s balance: ₹${this.#balance}`;
    // TODO 4: Return a formatted string like: "Rahul's balance: ₹500"
  }

  // PRIVATE HELPER (Hidden complexity)
  #logTransaction(type, amount) {
    const date = new Date().toLocaleTimeString();
    this.#transactions.push(`${date} - ${type}: ₹${amount}`);
  }
}


const myAccount = new BankAccount("Aarav", 1000);

myAccount.deposit(500);
myAccount.withdraw(200);
console.log(myAccount.checkBalance()); // Should show ₹1300

// Notice how abstraction protects your code:
// Try uncommenting the line below—JavaScript will throw a SyntaxError!
// console.log(myAccount.#balance); 