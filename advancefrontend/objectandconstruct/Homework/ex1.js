const employee1 = {
    name: "Aman",
    department: "Frontend",
    monthlySalary: 35000,
    experience: 2
};

const employee2 = {
    name: "Riya",
    department: "Backend",
    monthlySalary: 50000,
    experience: 5
};

const employee3 = {
    name: "Karan",
    department: "Testing",
    monthlySalary: 30000,
    experience: 1
};

// Create displayEmployee()
function displayEmployee(){
    console.log(this.name);
    console.log(this.department);
    console.log(this.monthlySalary);
    console.log(this.experience);
}

function displayEmployee(){
    console.log(this.monthlySalary*12);
}

// Create checkExperience()
function checkExperience(){
    if(this.experience>=3){
        console.log(this.name+" is eligible")
    }
    else {
        console.log(this.name+" is not eligible")
    }
}

// Execute both functions for all employees using call()
displayEmployee.call(employee1);
displayEmployee.call(employee2);
displayEmployee.call(employee3);

checkExperience.call(employee1);
checkExperience.call(employee2);
checkExperience.call(employee3);
