class Product {

    // Declare private fields
    #price;
    #stock;

    constructor(name, price, stock) {
        this.name = name;
        this.#price = price;
        this.#stock = stock;
    }

    // Create price getter
    get price() {
        return this.#price;
    }

    // Create price setter
    set price(newPrice) {
        if (newPrice > 0) {
            this.#price = newPrice;
            console.log(this.name, "price updated successfully!");
        } else {
            console.log("Price must be greater than zero!");
        }
    }

    // Create stock getter
    get stock() {
        return this.#stock;
    }

    // Create purchase() method
    purchase(quantity) {
        if (quantity <= 0) {
            console.log("Invalid purchase quantity!");
        }
        else if (quantity > this.#stock) {
            console.log("Insufficient stock for", this.name);
        }
        else {
            this.#stock -= quantity;
            console.log(quantity, this.name, "purchased successfully!");
        }
    }

    // Create static comparePrice() method
    static comparePrice(product1, product2) {
        if (product1.price > product2.price) {
            console.log(product1.name, "is more expensive.");
        }
        else if (product1.price < product2.price) {
            console.log(product2.name, "is more expensive.");
        }
        else {
            console.log("Both products have the same price.");
        }
    }
}


// Create product instances
const product1 = new Product("Laptop", 50000, 10);
const product2 = new Product("Mobile", 20000, 15);
const product3 = new Product("Headphones", 3000, 20);


// Perform purchases
product1.purchase(2);
product2.purchase(5);
product3.purchase(25);


// Display available stock
console.log("Laptop Stock:", product1.stock);
console.log("Mobile Stock:", product2.stock);
console.log("Headphones Stock:", product3.stock);


// Update product prices
product1.price = 55000;
product2.price = 18000;
product3.price = -100;


// Display updated prices
console.log("Laptop Price:", product1.price);
console.log("Mobile Price:", product2.price);
console.log("Headphones Price:", product3.price);


// Compare product prices
Product.comparePrice(product1, product2);
Product.comparePrice(product1, product3);
Product.comparePrice(product2, product3);
