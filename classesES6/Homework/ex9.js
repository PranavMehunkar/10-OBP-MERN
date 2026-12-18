class Product {

    // Private fields
    #price;
    #stock;

    constructor(name, price, stock) {
        this.name = name;
        this.#price = price;
        this.#stock = stock;
    }

    // Price getter
    get price() {
        return this.#price;
    }

    // Price setter
    set price(newPrice) {
        if (newPrice > 0) {
            this.#price = newPrice;
        } else {
            console.log("Invalid price!");
        }
    }

    // Stock getter
    get stock() {
        return this.#stock;
    }

    // Stock setter
    set stock(newStock) {
        if (newStock >= 0) {
            this.#stock = newStock;
        } else {
            console.log("Invalid stock!");
        }
    }

    // Purchase method
    purchase(quantity) {
        if (quantity <= 0) {
            console.log("Invalid purchase quantity!");
            return false;
        }

        if (quantity > this.#stock) {
            console.log("Insufficient stock for", this.name);
            return false;
        }

        this.#stock -= quantity;
        return true;
    }
}


class Customer {

    constructor(name, email) {
        this.name = name;
        this.email = email;
        this.orders = [];
    }

    // Display customer details
    displayDetails() {
        console.log("Customer Name:", this.name);
        console.log("Email:", this.email);
    }

    // Place order
    placeOrder(product, quantity) {
        if (product.purchase(quantity)) {
            const total = product.price * quantity;

            this.orders.push({
                productName: product.name,
                quantity: quantity,
                total: total
            });

            console.log(this.name, "ordered", product.name);
            console.log("Total Amount: ₹" + total);
            return true;
        }

        return false;
    }

    // Static customer counting method
    static getTotalCustomers(customers) {
        return customers.length;
    }
}


class PremiumCustomer extends Customer {

    constructor(name, email, discount) {

        // Call parent constructor
        super(name, email);

        this.discount = discount;
    }

    // Override placeOrder()
    placeOrder(product, quantity) {

        if (product.stock < quantity || quantity <= 0) {
            // Reuse parent validation and error handling
            return super.placeOrder(product, quantity);
        }

        const originalPrice = product.price;

        const discountedPrice =
            originalPrice - (originalPrice * this.discount / 100);

        if (product.purchase(quantity)) {

            const total = discountedPrice * quantity;

            this.orders.push({
                productName: product.name,
                quantity: quantity,
                originalPrice: originalPrice,
                discount: this.discount,
                total: total
            });

            console.log(this.name, "ordered", product.name);
            console.log("Discount:", this.discount + "%");
            console.log("Discounted Total: ₹" + total);

            return true;
        }

        return false;
    }
}


// Create products
const product1 = new Product("Laptop", 50000, 10);
const product2 = new Product("Mobile", 20000, 15);
const product3 = new Product("Headphones", 3000, 20);


// Create regular customers
const customer1 = new Customer("Rahul", "rahul@gmail.com");
const customer2 = new Customer("Amit", "amit@gmail.com");


// Create premium customers
const premium1 = new PremiumCustomer(
    "Priya",
    "priya@gmail.com",
    20
);

const premium2 = new PremiumCustomer(
    "Sneha",
    "sneha@gmail.com",
    10
);


// Store all customers in an array
const customers = [
    customer1,
    customer2,
    premium1,
    premium2
];


// Test regular customer orders
console.log("----- Regular Customer Orders -----");

customer1.placeOrder(product1, 1);
customer2.placeOrder(product2, 2);


// Test premium customer orders
console.log("----- Premium Customer Orders -----");

premium1.placeOrder(product1, 2);
premium2.placeOrder(product3, 3);


// Display customer details
console.log("----- Customer Details -----");

customer1.displayDetails();
premium1.displayDetails();


// Display final product stock
console.log("----- Final Product Stock -----");

console.log("Laptop Stock:", product1.stock);
console.log("Mobile Stock:", product2.stock);
console.log("Headphones Stock:", product3.stock);


// Display customer order information
console.log("----- Order Information -----");

for (let customer of customers) {
    console.log(customer.name, "Orders:", customer.orders);
}


// Count total customers
console.log(
    "Total Customers:",
    Customer.getTotalCustomers(customers)
);
