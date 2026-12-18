class Employee{
    constructor(name,id,salary)
    {
        this.name=name;
        this.id=id;
        this.salary=salary;
    }

    displayDetails(){
        console.log(this.name,this.id,this.salary);
    }

    calculateSalary(){
        console.log(this.salary);
        return this.salary;
    }
}

class Developer extends Employee{
    constructor(name,id,salary,lang)
    {
        super(name,id,salary);
        this.lang=lang;
    }
}

class SeniorDeveloper extends Developer{
    constructor(name,id,salary,lang,experience)
    {
        super(name,id,salary,lang);
        this.experience=experience;
    }
}

let emp1=new Employee("Akash",1,100000);

let empD=new SeniorDeveloper("Ajay",4,15000,'js',1);

console.log(empD);

empD.calculateSalary();