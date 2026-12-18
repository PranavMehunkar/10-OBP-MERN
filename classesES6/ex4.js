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
            console.log(`Added ₹${amount} successfully.`);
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
            console.log(`Spent ₹${amount} successfully.`);
        }
    }

    // Create balance getter
    get balance() {
        return this.#balance;
    }
}


// Create two wallet instances
const wallet1 = new Wallet(1000);
const wallet2 = new Wallet(2000);


// Add and spend money
wallet1.addMoney(500);
wallet1.spendMoney(300);

wallet2.addMoney(1000);
wallet2.spendMoney(500);


// Display wallet balances
console.log("Wallet 1 Balance:", wallet1.balance);
console.log("Wallet 2 Balance:", wallet2.balance);


// Try accessing private field outside the class
// console.log(wallet1.#balance); // SyntaxError
