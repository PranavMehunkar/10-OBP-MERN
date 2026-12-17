function Product(name, productId, category, price, stock) {

    // Initialize instance properties
    this.name = name;
    this.productId = productId;
    this.category = category;
    this.price = price;
    this.stock = stock;

    // Create displayProduct()
    this.displayProduct = function() {
        console.log("Product Name: " + this.name);
        console.log("Product ID: " + this.productId);
        console.log("Category: " + this.category);
        console.log("Price: ₹" + this.price);
        console.log("Available Stock: " + this.stock);
    };

    // Create updatePrice()
    this.updatePrice = function(newPrice) {
        this.price = newPrice;
        console.log(this.name + " price updated to ₹" + this.price);
    };

    // Create addStock()
    this.addStock = function(quantity) {
        if (quantity > 0) {
            this.stock += quantity;
            console.log(quantity + " units added to " + this.name);
        } else {
            console.log("Please enter a valid quantity!");
        }
    };

    // Create sellProduct()
    this.sellProduct = function(quantity) {
        if (quantity <= 0) {
            console.log("Please enter a valid quantity!");
        }
        else if (quantity > this.stock) {
            console.log("Insufficient stock for " + this.name);
        }
        else {
            this.stock -= quantity;
            console.log(quantity + " units sold of " + this.name);
        }
    };

    // Create checkStock()
    this.checkStock = function() {
        console.log("Current stock of " + this.name + ": " + this.stock);
    };
}

// Create five product instances
const product1 = new Product("Laptop", 101, "Electronics", 55000, 10);
const product2 = new Product("Mobile", 102, "Electronics", 20000, 15);
const product3 = new Product("Headphones", 103, "Accessories", 1500, 20);
const product4 = new Product("Shoes", 104, "Fashion", 2500, 12);
const product5 = new Product("Watch", 105, "Accessories", 3000, 8);

// Perform inventory operations

console.log("----- PRODUCT 1 -----");
product1.updatePrice(58000);
product1.addStock(5);
product1.sellProduct(3);
product1.checkStock();

console.log("----------------------");

console.log("----- PRODUCT 2 -----");
product2.updatePrice(22000);
product2.addStock(10);
product2.sellProduct(5);
product2.checkStock();

console.log("----------------------");

console.log("----- PRODUCT 3 -----");
product3.addStock(8);
product3.sellProduct(25);
product3.sellProduct(5);
product3.checkStock();

console.log("----------------------");

console.log("----- PRODUCT 4 -----");
product4.updatePrice(2800);
product4.sellProduct(4);
product4.addStock(6);
product4.checkStock();

console.log("----------------------");

console.log("----- PRODUCT 5 -----");
product5.sellProduct(2);
product5.addStock(10);
product5.updatePrice(3500);
product5.checkStock();

// Display updated inventory
console.log("===== UPDATED INVENTORY =====");

product1.displayProduct();
console.log("----------------------");

product2.displayProduct();
console.log("----------------------");

product3.displayProduct();
console.log("----------------------");

product4.displayProduct();
console.log("----------------------");

product5.displayProduct();
