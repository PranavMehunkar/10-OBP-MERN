class Employee {

    constructor(name, id, salary) {
        this.name=name;
        this.id=id;
        this.salary=salary;
    }

    // Create displayDetails() method
    displayDetails()
    {
        console.log(this.name,this.id,this.salary);
    }

    // Create static calculateAverageSalary() method
    static calculateAverageSalary(employees)
    {
        let totalSalary=0;
        for(let x of employees)
        {
            totalSalary+=x.salary;
        }
        if(employees.length<1) return -1;
        return totalSalary/employees.length;
    }

    // Create static compareSalary() method
    static compareSalary(employee1,employee2)
    {
        if(employee1.salary>employee2.salary)
        {
            console.log("Employee 1 earns more than Employee 2");
        }
        else if(employee1.salary<employee2.salary)
        {
            console.log("Employee 2 earns more than Employee 1");
        }
        else 
        {
            console.log("Both employees earns equally");
        }
    }
}

// Create employee instances
let emp1=new Employee("Rahul",1,100);
let emp2=new Employee("Pranav",2,200);
let emp3=new Employee("Anway",3,300);
let emp4=new Employee("Jatin",4,400);

// Store instances inside an array
let employees=[emp1,emp2,emp3,emp4];

// Call static methods using the class name
let ans=Employee.calculateAverageSalary(employees);
console.log(ans);

Employee.compareSalary(emp1,emp2);
Employee.compareSalary(emp3,emp4);