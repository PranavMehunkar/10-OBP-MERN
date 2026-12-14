const employee1 = {
    name: "Aman",
    department: "Frontend",
    salary: 35000,
    age:20
};

const employee2 = {
    name: "Riya",
    department: "Backend",
    salary: 45000
};

function displayDetails(){
    console.log(this);
    for(let key in this)
    {
        console.log(key,this[key]);
    }
}

let newFunc=displayDetails.bind(employee1);

newFunc();
newFunc();
newFunc();