// PART A - PRODUCT MANAGEMENT

class Product {

    #stock;

    constructor(name, productId, price, stock) {
            this.name = name;
            this.productId = productId;
            this.price = price;
            this.#stock = stock;
        }

        checkStock() {
            return this.#stock > 0;
        }

        reduceStock(quantity) {

            if (!Number.isInteger(quantity) || quantity <= 0) {
                return false;
            }

            if (quantity > this.#stock) {
                return false;
            }

            this.#stock -= quantity;
            return true;
        }

        getStock() {
            return this.#stock;
        }

        displayDetails() {
            return `${this.name} | ID: ${this.productId} | Price: ₹${this.price} | Stock: ${this.#stock}`;
        }
    }


    // PART B - CUSTOMER MANAGEMENT

    class User {

        constructor(name, email, userId) {
            this.name = name;
            this.email = email;
            this.userId = userId;
        }

        displayUser() {
            return `${this.name} (${this.email})`;
        }
    }


    class Customer extends User {

        #cart = [];

        constructor(name, email, userId) {
            super(name, email, userId);
        }

        // Add products to cart
        addToCart(product, quantity) {

            if (!(product instanceof Product)) {
                log("Invalid product.");
                return;
            }

            if (!Number.isInteger(quantity) || quantity <= 0) {
                log("Invalid quantity.");
                return;
            }

            const existingItem = this.#cart.find(
                item => item.product.productId === product.productId
            );

            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                this.#cart.push({
                    product: product,
                    quantity: quantity
                });
            }

            console.log(`${quantity} ${product.name} added to ${this.name}'s cart.`);
        }

        // Remove products from cart
        removeFromCart(productId) {

            const oldLength = this.#cart.length;

            this.#cart = this.#cart.filter(
                item => item.product.productId !== productId
            );

            if (this.#cart.length < oldLength) {
                console.log("Product removed from " + this.name + "'s cart.");
            } else {
                console.log("Product not found in cart.");
            }
        }

        // Calculate total cart value
        calculateTotal() {

            return this.#cart.reduce(
                (total, item) =>
                    total + item.product.price * item.quantity,
                0
            );
        }

        // Display cart details
        displayCart() {

            if (this.#cart.length === 0) {
                return `${this.name}'s cart is empty.`;
            }

            let details = `Cart of ${this.name}:\n`;

            this.#cart.forEach(item => {
                details += `${item.product.name} x ${item.quantity} = ₹${item.product.price * item.quantity}\n`;
            });

            details += `Total: ₹${this.calculateTotal()}`;

            return details;
        }

        // Return a copy of cart items
        getCartItems() {
            return this.#cart.map(item => ({
                product: item.product,
                quantity: item.quantity
            }));
        }

        clearCart() {
            this.#cart = [];
        }
    }


    // PART C - PAYMENT MANAGEMENT

    class Payment {

        constructor(amount) {

            if (new.target === Payment) {
                throw new Error("Payment is an abstract class.");
            }

            if (!Number.isFinite(amount) || amount <= 0) {
                throw new Error("Invalid payment amount.");
            }

            this.amount = amount;
        }

        processPayment() {
            throw new Error("Child class must implement processPayment().");
        }
    }


    class UPIPayment extends Payment {

        constructor(amount, upiId) {
            super(amount);
            this.upiId = upiId;
        }

        processPayment() {
            console.log(`UPI payment of ₹${this.amount} successful using ${this.upiId}.`);
            return true;
        }
    }


    class CardPayment extends Payment {

        constructor(amount, cardNumber) {
            super(amount);
            this.cardNumber = cardNumber;
        }

        processPayment() {
            console.log(`Card payment of ₹${this.amount} successful using card ending ${this.cardNumber.slice(-4)}.`);
            return true;
        }
    }


    // PART D - ORDER MANAGEMENT

    class Order {

        constructor(customer, paymentMethod) {

            this.orderId = Math.floor(Math.random() * 9000) + 1000;
            this.customer = customer;
            this.paymentMethod = paymentMethod;

            // Composition: order contains cart products
            this.purchasedProducts = customer.getCartItems();

            this.totalAmount = customer.calculateTotal();
            this.status = "Pending";
        }

        placeOrder() {

            if (this.purchasedProducts.length === 0) {
                console.log("Order failed: Cart is empty.");
                return false;
            }

            // Check payment amount
            if (this.paymentMethod.amount !== this.totalAmount) {
                console.log("Order failed: Payment amount does not match cart total.");
                return false;
            }

            // Check product availability before payment
            for (let item of this.purchasedProducts) {

                if (item.product.getStock() < item.quantity) {

                    console.log(`Order failed: ${item.product.name} is out of stock or has insufficient stock.`);

                    return false;
                }
            }

            // Process payment
            const paymentSuccess = this.paymentMethod.processPayment();

            if (!paymentSuccess) {
                console.log("Order failed: Payment unsuccessful.");
                return false;
            }

            // Reduce stock only after successful payment
            for (let item of this.purchasedProducts) {
                item.product.reduceStock(item.quantity);
            }

            this.customer.clearCart();

            this.status = "Confirmed";

            this.displayOrderConfirmation();

            return true;
        }

        displayOrderConfirmation() {

            console.log("\n----- ORDER CONFIRMATION -----");

            console.log("Order ID: " + this.orderId);
            console.log("Customer: " + this.customer.name);
            console.log("Email: " + this.customer.email);

            this.purchasedProducts.forEach(item => {
                console.log(`${item.product.name} x ${item.quantity}`);
            });

            console.log("Total Amount: ₹" + this.totalAmount);
            console.log("Payment Method: " + this.paymentMethod.constructor.name);
            console.log("Order Status: " + this.status);

            console.log("------------------------------");
        }
    }


    // FINAL DEMONSTRATION

    // Create three products

    const laptop = new Product("Laptop", 101, 50000, 5);

    const mouse = new Product("Mouse", 102, 500, 10);

    const headphones = new Product("Headphones", 103, 1500, 0);


    // Display products

    console.log("===== PRODUCT DETAILS =====");

    console.log(laptop.displayDetails());
    console.log(mouse.displayDetails());
    console.log(headphones.displayDetails());


    // Create two customers

    const customer1 = new Customer(
        "Rahul",
        "rahul@gmail.com",
        1
    );

    const customer2 = new Customer(
        "Priya",
        "priya@gmail.com",
        2
    );


    // Customer 1 adds products

    console.log("\n===== CUSTOMER 1 CART =====");

    customer1.addToCart(laptop, 1);
    customer1.addToCart(mouse, 2);

    console.log(customer1.displayCart());


    // Customer 2 adds products

    console.log("\n===== CUSTOMER 2 CART =====");

    customer2.addToCart(mouse, 1);
    customer2.addToCart(headphones, 1);

    console.log(customer2.displayCart());


    // Order 1 - UPI Payment

    console.log("\n===== ORDER 1 =====");

    const payment1 = new UPIPayment(
        customer1.calculateTotal(),
        "rahul@upi"
    );

    const order1 = new Order(customer1, payment1);

    order1.placeOrder();


    // Order 2 - Attempt out-of-stock purchase

    console.log("\n===== ORDER 2 - OUT OF STOCK TEST =====");

    const payment2 = new CardPayment(
        customer2.calculateTotal(),
        "1234567812345678"
    );

    const order2 = new Order(customer2, payment2);

    order2.placeOrder();


    // Remove out-of-stock product

    console.log("\n===== UPDATE CUSTOMER 2 CART =====");

    customer2.removeFromCart(103);

    console.log(customer2.displayCart());


    // Order 3 - Card Payment

    console.log("\n===== ORDER 3 =====");

    const payment3 = new CardPayment(
        customer2.calculateTotal(),
        "9876543298765432"
    );

    const order3 = new Order(customer2, payment3);

    order3.placeOrder();


    // Verify final stock

    console.log("\n===== FINAL PRODUCT STOCK =====");

    console.log(laptop.displayDetails());
    console.log(mouse.displayDetails());
    console.log(headphones.displayDetails());


    // Verify customer carts are independent

    console.log("\n===== CART INDEPENDENCE TEST =====");

    console.log(customer1.displayCart());
    console.log(customer2.displayCart());

