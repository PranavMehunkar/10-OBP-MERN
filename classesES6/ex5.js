class Vehicle {

    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }

    // Create displayDetails() method
    displayDetails() {
        console.log("Brand:", this.brand);
        console.log("Model:", this.model);
    }
}


class Car extends Vehicle {

    constructor(brand, model, doors) {

        // Call parent constructor using super()
        super(brand, model);

        this.doors = doors;
    }

    // Display car details
    displayCarDetails() {
        console.log("Car Details:");
        this.displayDetails();
        console.log("Doors:", this.doors);
    }
}


class Bike extends Vehicle {

    constructor(brand, model, engineCapacity) {

        // Call parent constructor using super()
        super(brand, model);

        this.engineCapacity = engineCapacity;
    }

    // Display bike details
    displayBikeDetails() {
        console.log("Bike Details:");
        this.displayDetails();
        console.log("Engine Capacity:", this.engineCapacity, "cc");
    }
}


// Create Car and Bike instances
const car1 = new Car("Toyota", "Fortuner", 4);
const bike1 = new Bike("Royal Enfield", "Classic 350", 350);


// Display their details
car1.displayCarDetails();

console.log("----------------");

bike1.displayBikeDetails();
