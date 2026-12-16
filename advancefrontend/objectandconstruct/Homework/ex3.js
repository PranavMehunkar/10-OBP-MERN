const cart = {
    customerName: "Rahul",
    items: [],
    totalAmount: 0,

    // Create addItem()
    addItem:function(name,price,quantity)
    {
        let items={
            name:name,
            price:price,
            quantity:quantity
        }
        this.items.push(items);
    },

    // Create removeItem()
    removeItem:function(name)
    {
       const index = this.items.findIndex(item => item.name === name);

        if (index !== -1) {
            this.items.splice(index, 1);
            console.log(name + " removed from cart.");
        } else {
            console.log("Product not found.");
        }
    },

    // Create updateQuantity()
    updateQuantity:function(itemName, newQuantity)
    {
        const product = this.items.find(item => item.itemName === itemName);

        if (product) {
            product.itemQuantity = newQuantity;
            console.log(itemName + " quantity updated.");
        } else {
            console.log("Product not found.");
        }
    },

    // Create calculateTotal()
    calculateTotal:function()
    {
        this.totalAmount = 0;

        for (let item of this.items) {
            this.totalAmount += item.price * item.quantity;
        }

        return this.totalAmount;
    },

    // Create applyDiscount()
    applyDiscount:function(percentage){
        let total = this.calculateTotal();

        let discount = (total * percentage) / 100;

        this.totalAmount = total - discount;

        console.log("Discount: " + percentage + "%");
        console.log("Discount Amount: ₹" + discount);

        return this.totalAmount;
    },

    // Create displayCart()
    displayCart:function()
    {
        console.log("Customer Name: " + this.customerName);
        console.log("------ Shopping Cart ------");

        for (let item of this.items) {
            console.log(
                item.name +
                " | Price: ₹" + item.price +
                " | Quantity: " + item.quantity +
                " | Subtotal: ₹" + (item.price * item.quantity)
            );
        }

        console.log("---------------------------");
        console.log("Total Amount: ₹" + this.totalAmount);
    }

};

// Test your cart below
cart.addItem('Mobile',100,5);
cart.addItem('TV',200,10);
cart.addItem('Fridge',300,15);
cart.addItem('Washing Machine',400,20);
cart.displayCart();

cart.removeItem('TV');
cart.displayCart();

cart.updateQuantity('Mobile',10);
cart.displayCart();

cart.calculateTotal();
cart.displayCart();

cart.applyDiscount(10);
cart.displayCart();