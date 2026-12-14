const employee1 = {
    name: "Rahul",
    basicSalary:20000,
    bonus: 5000
};

const employee2 = {
    name: "Priya",
    basicSalary: 40000,
    bonus: 8000
};

// Create calculateSalary() here
function calculateSalary(sequence)
{
    console.log(sequence,this.basicSalary+this.bonus);
}

// // Use call()
// calculateSalary.call(employee1,1);

// Use apply()
// calculateSalary.apply(employee2,[2]);

// Use bind() and execute the returned function
let newFunc=calculateSalary.bind(employee1,3);
let newFunc2=calculateSalary.bind(employee2,2);

newFunc();

let func3=(a,b)=>{
    return 20;
}


