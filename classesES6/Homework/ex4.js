class Wallet {

    // Declare private field
    #balance;

    constructor(initialBalance) {
        this.#balance = initialBalance;
    }

    // Create addMoney() method
    addMoney(amount) {
        if (amount > 0) {
            this.#balance += amount;
            console.log("₹" + amount + " added successfully!");
        } else {
            console.log("Invalid amount!");
        }
    }

    // Create spendMoney() method
    spendMoney(amount) {
        if (amount <= 0) {
            console.log("Invalid amount!");
        }
        else if (amount > this.#balance) {
            console.log("Insufficient balance!");
        }
        else {
            this.#balance -= amount;
            console.log("₹" + amount + " spent successfully!");
        }
    }

    // Create balance getter
    get balance() {
        return this.#balance;
    }

    // Create displayBalance() method
    displayBalance() {
        console.log("Available Balance: ₹" + this.#balance);
    }
}


// Create wallet instances
const wallet1 = new Wallet(1000);
const wallet2 = new Wallet(2000);
const wallet3 = new Wallet(500);


// Perform transactions
wallet1.addMoney(500);
wallet1.spendMoney(300);

wallet2.addMoney(1000);
wallet2.spendMoney(500);

wallet3.addMoney(200);
wallet3.spendMoney(1000);


// Display wallet balances
console.log("Wallet 1:");
wallet1.displayBalance();

console.log("Wallet 2:");
wallet2.displayBalance();

console.log("Wallet 3:");
wallet3.displayBalance();


// Access balance through getter
console.log("Wallet 1 Balance:", wallet1.balance);
console.log("Wallet 2 Balance:", wallet2.balance);
console.log("Wallet 3 Balance:", wallet3.balance);


// Try accessing private field outside the class
// console.log(wallet1.#balance); // SyntaxError
