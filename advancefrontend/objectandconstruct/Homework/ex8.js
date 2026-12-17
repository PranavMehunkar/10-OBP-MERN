function Employee(name, employeeId, department, monthlySalary) {

    // Initialize instance properties
    this.name = name;
    this.employeeId = employeeId;
    this.department = department;
    this.monthlySalary = monthlySalary;
}

// Add displayDetails() to Employee.prototype
Employee.prototype.displayDetails = function() {
    console.log("Employee Name: " + this.name);
    console.log("Employee ID: " + this.employeeId);
    console.log("Department: " + this.department);
    console.log("Monthly Salary: ₹" + this.monthlySalary);
};

// Add calculateAnnualSalary() to Employee.prototype
Employee.prototype.calculateAnnualSalary = function() {
    return this.monthlySalary * 12;
};

// Add increaseSalary() to Employee.prototype
Employee.prototype.increaseSalary = function(percentage) {
    let increment = this.monthlySalary * percentage / 100;

    this.monthlySalary += increment;

    console.log(this.name + "'s salary increased by " + percentage + "%");
};

// Add changeDepartment() to Employee.prototype
Employee.prototype.changeDepartment = function(newDepartment) {
    this.department = newDepartment;

    console.log(this.name + "'s department changed to " + newDepartment);
};

// Create five employee instances
const employee1 = new Employee("Rahul", 101, "IT", 40000);
const employee2 = new Employee("Priya", 102, "HR", 35000);
const employee3 = new Employee("Amit", 103, "Finance", 45000);
const employee4 = new Employee("Sneha", 104, "Marketing", 38000);
const employee5 = new Employee("Rohan", 105, "Sales", 30000);

// Display details and annual salary of every employee
console.log("===== EMPLOYEE DETAILS =====");

function displayEmployee(employee) {
    employee.displayDetails();

    console.log("Annual Salary: ₹" + employee.calculateAnnualSalary());

    console.log("----------------------------");
}

displayEmployee(employee1);
displayEmployee(employee2);
displayEmployee(employee3);
displayEmployee(employee4);
displayEmployee(employee5);

// Perform operations
console.log("===== EMPLOYEE UPDATES =====");

// Increase salary of two employees
employee1.increaseSalary(10);
employee3.increaseSalary(15);

// Change department of one employee
employee2.changeDepartment("IT");

// Display updated employee information
console.log("===== UPDATED EMPLOYEE DETAILS =====");

displayEmployee(employee1);
displayEmployee(employee2);
displayEmployee(employee3);
