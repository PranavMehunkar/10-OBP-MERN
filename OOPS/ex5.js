class Restaurant {

    constructor(name, location) {
        this.name = name;
        this.location = location;
    }

}

class Order {

    // Declare private order status
    #status = "Order Placed";

    constructor(orderId, customerName, restaurant) {
        this.orderId = orderId;
        this.customerName = customerName;
        this.restaurant = restaurant;
    }

    // Create updateStatus()
    updateStatus(newStatus) {
        this.#status = newStatus;
        console.log("Order Status Updated:", this.#status);
    }

    // Create getStatus()
    getStatus() {
        return this.#status;
    }

}


class DeliveryPartner {

    constructor(name, id) {
        this.name = name;
        this.id = id;
    }

    // Create a common delivery method
    deliver(order) {
        console.log(this.name + " is delivering Order " + order.orderId);
    }

}


class BikeDeliveryPartner extends DeliveryPartner {

    // Implement bike delivery
    deliver(order) {
        console.log(this.name + " is delivering Order " + order.orderId + " by Bike.");
    }

}


class CarDeliveryPartner extends DeliveryPartner {

    // Implement car delivery
    deliver(order) {
        console.log(this.name + " is delivering Order " + order.orderId + " by Car.");
    }

}


// Create restaurant
const restaurant1 = new Restaurant("Dominos", "Pune");

// Create order
const order1 = new Order(101, "Rahul", restaurant1);

// Create delivery partners
const bikePartner = new BikeDeliveryPartner("Amit", 1);
const carPartner = new CarDeliveryPartner("Rohan", 2);

// Simulate order delivery

console.log("Initial Status:", order1.getStatus());

order1.updateStatus("Preparing");

order1.updateStatus("Ready for Pickup");

bikePartner.deliver(order1);

order1.updateStatus("Out for Delivery");

order1.updateStatus("Delivered");

// Display final order information
console.log("\n----- Final Order Information -----");

console.log("Order ID:", order1.orderId);
console.log("Customer Name:", order1.customerName);
console.log("Restaurant:", order1.restaurant.name);
console.log("Location:", order1.restaurant.location);
console.log("Order Status:", order1.getStatus());