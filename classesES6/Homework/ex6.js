class Vehicle {

    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }

    // Create displayDetails() method
    displayDetails() {
        console.log("Brand:", this.brand);
        console.log("Model:", this.model);
        console.log("Manufacturing Year:", this.year);
    }
}


class Car extends Vehicle {

    constructor(brand, model, year, doors) {

        // Call parent constructor
        super(brand, model, year);

        this.doors = doors;
    }

    // Display car details
    displayCarDetails() {
        console.log("Car Details:");
        this.displayDetails();
        console.log("Number of Doors:", this.doors);
    }
}


class Bike extends Vehicle {

    constructor(brand, model, year, engineCapacity) {

        // Call parent constructor
        super(brand, model, year);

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
const car1 = new Car("Toyota", "Fortuner", 2024, 4);

const bike1 = new Bike("Royal Enfield", "Classic 350", 2023, 350);


// Call their methods
car1.displayCarDetails();

console.log("----------------------");

bike1.displayBikeDetails();
