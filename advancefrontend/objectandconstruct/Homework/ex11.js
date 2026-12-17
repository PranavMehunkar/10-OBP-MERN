// Create employee objects
const employee1 = {
    name: "Rahul",
    department: "IT",
    monthlySalary: 40000,
    experience: 3
};

const employee2 = {
    name: "Priya",
    department: "HR",
    monthlySalary: 35000,
    experience: 2
};

const employee3 = {
    name: "Amit",
    department: "Finance",
    monthlySalary: 50000,
    experience: 5
};

// Create displayEmployee()
function displayEmployee() {
    console.log("Employee Name: " + this.name);
    console.log("Department: " + this.department);
    console.log("Monthly Salary: ₹" + this.monthlySalary);
    console.log("Experience: " + this.experience + " years");
}

// Use call()
console.log("===== CALL METHOD =====");

displayEmployee.call(employee1);

// Create a salary-related function
function calculateAnnualSalary(bonus) {
    let annualSalary = this.monthlySalary * 12 + bonus;

    console.log("Employee: " + this.name);
    console.log("Annual Salary with Bonus: ₹" + annualSalary);

    return annualSalary;
}

// Use apply()
console.log("===== APPLY METHOD =====");

calculateAnnualSalary.apply(employee2, [20000]);

// Use bind()
console.log("===== BIND METHOD =====");

const boundEmployee = displayEmployee.bind(employee3);

boundEmployee();


// Create Department constructor
function Department(name, departmentHead) {

    // Initialize department properties
    this.name = name;
    this.departmentHead = departmentHead;
    this.employees = [];
}

// Add addEmployee() to Department.prototype
Department.prototype.addEmployee = function(employee) {
    this.employees.push(employee);

    console.log(employee.name + " added to " + this.name + " department.");
};

// Add displayDepartment() to Department.prototype
Department.prototype.displayDepartment = function() {

    console.log("Department Name: " + this.name);
    console.log("Department Head: " + this.departmentHead);

    console.log("Employees:");

    if (this.employees.length === 0) {
        console.log("No employees in this department.");
    }
    else {
        this.employees.forEach(function(employee) {
            console.log("--------------------");
            console.log("Name: " + employee.name);
            console.log("Department: " + employee.department);
            console.log("Monthly Salary: ₹" + employee.monthlySalary);
            console.log("Experience: " + employee.experience + " years");
        });
    }
};


// Create department instances
const department1 = new Department("IT", "Mr. Sharma");
const department2 = new Department("HR", "Mrs. Verma");

// Add employees to departments
console.log("===== ADDING EMPLOYEES =====");

department1.addEmployee(employee1);
department1.addEmployee(employee3);

department2.addEmployee(employee2);

// Display department details
console.log("===== DEPARTMENT DETAILS =====");

department1.displayDepartment();

console.log("------------------------------");

department2.displayDepartment();
