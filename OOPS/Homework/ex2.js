class Person {
    constructor(name,age,email)
    {
        this.name=name;
        this.age=age;
        this.email=email;
    }

    displayDetails()
    {
        console.log(this.name,this.age,this.email);
    }
}

class Student extends Person{
    #marks;
    constructor(name,age,email,rollNumber,course,marks)
    {
        super(name,age,email);
        this.rollNumber=rollNumber;
        this.course=course;
        this.#marks=0;

        this.marks=marks;
    }

    get marks() {
        return this.#marks;
    }

    set marks(newMarks) {

        if (newMarks >= 0 && newMarks <= 100) {
            this.#marks = newMarks;
        } else {
            console.log("Invalid marks! Enter between 0 and 100.");
        }
    }

    study(){
        return `${this.name} is studying ${this.course}`;
    }

    displayDetails() {
        return `
            <h3>Student Details</h3>
            ${super.displayDetails()}
            Roll Number: ${this.rollNumber}<br>
            Course: ${this.course}<br>
            Marks: ${this.getMarks()}<br>
            Activity: ${this.study()}
        `;
    }
}

let stu1=new Student("Rahul",21,"abc",1,"B.Tech",45);
let stu2=new Student("Pranav",22,"bcd",2,"B.Sc",78);

class Teacher extends Person{
    constructor(name,age,email,employeeId,subject,salary)
    {
        super(name,age,email);
        this.employeeId=employeeId;
        this.subject=subject;
        this.salary=salary;
    }
    teach(){
        return `${this.name} is teaching ${this.subject}`;
    }

     displayDetails() {
        return `
            <h3>Teacher Details</h3>
            ${super.displayDetails()}
            Employee ID: ${this.employeeId}<br>
            Subject: ${this.subject}<br>
            Salary: ₹${this.salary}<br>
            Activity: ${this.teach()}
        `;
    }
}

let tea1=new Teacher("Sharvari",45,"abc",1,"DSA",1000);
let tea2=new Teacher("Minakshi",50,"bcd",2,"DBMS",2000);

class AdminStaff extends Person{
    constructor(name,age,email,employeeId,department,designation)
    {
        super(name,age,email);
        this.employeeId=employeeId;
        this.department=department;
        this.designation=designation;
    }
    manageRecords(){
        return `${this.name} is working in ${this.department}`;
    }

    displayDetails() {
        return `
            <h3>Admin Staff Details</h3>
            ${super.displayDetails()}
            Employee ID: ${this.employeeId}<br>
            Department: ${this.department}<br>
            Designation: ${this.designation}<br>
            Activity: ${this.manageRecords()}
        `;
    }
}

let staff1=new AdminStaff("Anway",45,"abc",1,"IT","Clerk");
let staff2=new AdminStaff("Jatin",50,"bcd",2,"CSE","Accountant");

stu1.marks=90;
stu2.marks=95

stu1.marks=120;