function Vehicle(brand, model, year, fuelType, currentSpeed) {

    // Initialize instance properties
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.fuelType = fuelType;
    this.currentSpeed = currentSpeed;
}

// Add displayDetails() to Vehicle.prototype
Vehicle.prototype.displayDetails = function() {
    console.log("Brand: " + this.brand);
    console.log("Model: " + this.model);
    console.log("Manufacturing Year: " + this.year);
    console.log("Fuel Type: " + this.fuelType);
    console.log("Current Speed: " + this.currentSpeed + " km/h");
};

// Add accelerate() to Vehicle.prototype
Vehicle.prototype.accelerate = function(speed) {
    if (speed > 0) {
        this.currentSpeed += speed;
        console.log(this.brand + " accelerated by " + speed + " km/h");
    } else {
        console.log("Enter a valid acceleration value!");
    }
};

// Add brake() to Vehicle.prototype
Vehicle.prototype.brake = function(speed) {
    if (speed <= 0) {
        console.log("Enter a valid braking value!");
    }
    else if (speed > this.currentSpeed) {
        this.currentSpeed = 0;
        console.log(this.brand + " stopped completely.");
    }
    else {
        this.currentSpeed -= speed;
        console.log(this.brand + " slowed down by " + speed + " km/h");
    }
};

// Add getVehicleAge() to Vehicle.prototype
Vehicle.prototype.getVehicleAge = function(currentYear) {
    return currentYear - this.year;
};

// Create four vehicle instances
const vehicle1 = new Vehicle("Toyota", "Fortuner", 2022, "Diesel", 60);
const vehicle2 = new Vehicle("Honda", "City", 2020, "Petrol", 80);
const vehicle3 = new Vehicle("Tesla", "Model 3", 2023, "Electric", 100);
const vehicle4 = new Vehicle("Royal Enfield", "Classic 350", 2021, "Petrol", 50);

// Perform vehicle operations
console.log("===== VEHICLE OPERATIONS =====");

vehicle1.accelerate(30);
vehicle1.brake(20);

vehicle2.accelerate(40);
vehicle2.brake(50);

vehicle3.accelerate(50);
vehicle3.brake(200);

vehicle4.accelerate(25);
vehicle4.brake(10);

// Display updated details
console.log("===== UPDATED VEHICLE DETAILS =====");

function displayVehicle(vehicle) {
    vehicle.displayDetails();

    console.log("Vehicle Age: " + vehicle.getVehicleAge(2026) + " years");

    console.log("----------------------------");
}

displayVehicle(vehicle1);
displayVehicle(vehicle2);
displayVehicle(vehicle3);
displayVehicle(vehicle4);

// Verify shared prototype methods
console.log("===== PROTOTYPE VERIFICATION =====");

console.log(vehicle1.accelerate === vehicle2.accelerate);
console.log(vehicle1.brake === vehicle2.brake);
console.log(vehicle1.displayDetails === vehicle2.displayDetails);
