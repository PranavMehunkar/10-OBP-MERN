class Employee {

    constructor(name, id, salary) {
        this.name = name;
        this.id = id;
        this.salary = salary;
    }

    // Create calculateBonus() method
    calculateBonus() {
        return this.salary * 0.10;
    }

    // Create displayDetails() method
    displayDetails() {
        console.log("Name:", this.name);
        console.log("ID:", this.id);
        console.log("Salary:", this.salary);
        console.log("Bonus:", this.calculateBonus());
    }
}


class Manager extends Employee {

    constructor(name, id, salary, department) {

        // Call parent constructor
        super(name, id, salary);

        this.department = department;
    }

    // Override calculateBonus()
    calculateBonus() {
        return this.salary * 0.20;
    }

    // Override displayDetails()
    displayDetails() {
        console.log("Manager Details:");

        // Call parent displayDetails() using super
        super.displayDetails();

        console.log("Department:", this.department);
    }
}


// Create Employee and Manager instances
const emp1 = new Employee("Rahul", 101, 30000);

const manager1 = new Manager("Priya", 102, 60000, "IT");


// Display employee details
console.log("Employee Details:");
emp1.displayDetails();

console.log("----------------------");

// Display manager details
manager1.displayDetails();

console.log("----------------------");

// Calculate bonuses
const employeeBonus = emp1.calculateBonus();
const managerBonus = manager1.calculateBonus();

console.log("Employee Bonus:", employeeBonus);
console.log("Manager Bonus:", managerBonus);


// Compare bonuses
if (employeeBonus > managerBonus) {
    console.log("Employee gets a higher bonus.");
}
else if (employeeBonus < managerBonus) {
    console.log("Manager gets a higher bonus.");
}
else {
    console.log("Both get the same bonus.");
}
