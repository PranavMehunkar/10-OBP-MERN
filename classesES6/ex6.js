class Employee {

    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    // Calculate 10% bonus
    calculateBonus() {
        return this.salary * 0.10;
    }

    // Display employee details
    displayDetails() {
        console.log("Name:", this.name);
        console.log("Salary:", this.salary);
        console.log("Bonus:", this.calculateBonus());
    }
}


class Manager extends Employee {

    constructor(name, salary, department) {

        // Call parent constructor
        super(name, salary);

        this.department = department;
    }

    // Override calculateBonus()
    calculateBonus() {
        return this.salary * 0.20;
    }

    // Override displayDetails()
    displayDetails() {
        console.log("Manager Details:");

        // Call parent method using super
        super.displayDetails();

        console.log("Department:", this.department);
    }
}


// Create Employee and Manager instances
const emp1 = new Employee("Rahul", 30000);

const manager1 = new Manager("Priya", 60000, "IT");


// Display employee details
console.log("Employee Details:");
emp1.displayDetails();

console.log("----------------------");

// Display manager details
manager1.displayDetails();

console.log("----------------------");

// Calculate their bonuses
console.log("Employee Bonus:", emp1.calculateBonus());

console.log("Manager Bonus:", manager1.calculateBonus());
