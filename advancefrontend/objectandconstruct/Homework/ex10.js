function ShoppingProduct(name, productId, category, price, stock) {

    // Initialize instance properties
    this.name = name;
    this.productId = productId;
    this.category = category;
    this.price = price;
    this.stock = stock;
}

// Add displayProduct() to ShoppingProduct.prototype
ShoppingProduct.prototype.displayProduct = function() {
    console.log("Product Name: " + this.name);
    console.log("Product ID: " + this.productId);
    console.log("Category: " + this.category);
    console.log("Price: ₹" + this.price.toFixed(2));
    console.log("Available Stock: " + this.stock);
};

// Add applyDiscount() to ShoppingProduct.prototype
ShoppingProduct.prototype.applyDiscount = function(percentage) {
    if (percentage > 0 && percentage <= 100) {
        let discount = this.price * percentage / 100;
        this.price -= discount;

        console.log(percentage + "% discount applied to " + this.name);
        console.log("New Price: ₹" + this.price.toFixed(2));
    }
    else {
        console.log("Invalid discount percentage!");
    }
};

// Add updateStock() to ShoppingProduct.prototype
ShoppingProduct.prototype.updateStock = function(quantity) {
    if (this.stock + quantity >= 0) {
        this.stock += quantity;
        console.log("Stock updated for " + this.name);
    }
    else {
        console.log("Insufficient stock to reduce!");
    }
};

// Add calculateTotalPrice() to ShoppingProduct.prototype
ShoppingProduct.prototype.calculateTotalPrice = function(quantity) {
    if (this.checkAvailability(quantity)) {
        let total = this.price * quantity;
        console.log("Total Price for " + quantity + " units: ₹" + total.toFixed(2));
        return total;
    }
    else {
        console.log("Cannot calculate price. Insufficient stock!");
        return 0;
    }
};

// Add checkAvailability() to ShoppingProduct.prototype
ShoppingProduct.prototype.checkAvailability = function(quantity) {
    if (quantity > 0 && quantity <= this.stock) {
        console.log(quantity + " units of " + this.name + " are available.");
        return true;
    }
    else {
        console.log("Requested quantity is not available for " + this.name);
        return false;
    }
};

// Create five product instances
const product1 = new ShoppingProduct("Laptop", 101, "Electronics", 60000, 10);
const product2 = new ShoppingProduct("Mobile", 102, "Electronics", 25000, 15);
const product3 = new ShoppingProduct("Headphones", 103, "Accessories", 2000, 20);
const product4 = new ShoppingProduct("Shoes", 104, "Fashion", 3000, 12);
const product5 = new ShoppingProduct("Smart Watch", 105, "Accessories", 5000, 8);

// Perform product operations
console.log("===== PRODUCT OPERATIONS =====");

// Apply different discounts
product1.applyDiscount(10);
product2.applyDiscount(15);
product3.applyDiscount(5);
product4.applyDiscount(20);
product5.applyDiscount(10);

console.log("----------------------------");

// Update stock of multiple products
product1.updateStock(5);
product2.updateStock(-3);
product3.updateStock(10);
product4.updateStock(-2);
product5.updateStock(5);

console.log("----------------------------");

// Check availability
product1.checkAvailability(5);
product2.checkAvailability(20);
product3.checkAvailability(15);
product4.checkAvailability(5);
product5.checkAvailability(10);

console.log("----------------------------");

// Calculate total price
product1.calculateTotalPrice(2);
product2.calculateTotalPrice(3);
product3.calculateTotalPrice(5);
product4.calculateTotalPrice(2);
product5.calculateTotalPrice(1);

// Display final product details
console.log("===== FINAL PRODUCT DETAILS =====");

product1.displayProduct();
console.log("----------------------------");

product2.displayProduct();
console.log("----------------------------");

product3.displayProduct();
console.log("----------------------------");

product4.displayProduct();
console.log("----------------------------");

product5.displayProduct();
console.log("----------------------------");
