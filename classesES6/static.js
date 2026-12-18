class Employee {

    constructor(name, salary) {
        this.eName=name;
        this.eSalary=salary;
    }


    // Create displayDetails() method
    displayDetails()
    {
        console.log(this.eName,this.eSalary);
    }

    static calculateAverageSalary(emparr) 
    {
        let totalSalary=0;
        for(let x of emparr)
        {
            totalSalary+=x.eSalary;
        }
        if(emparr.length<1) return -1;
        return totalSalary/emparr.length;
    }
}

let ep=[];

for(let i=0;i<4;i++)
{
    ep.push(new Employee(`Rajat${i}`, 100+i));
}

let ans=Employee.calculateAverageSalary(ep);
console.log(ans);

// Create employee instances


// Store them inside an array


// Display employee details


// Calculate and display average salary