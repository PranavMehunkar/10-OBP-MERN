class Student {

    // Create constructor here
    constructor(sName,rollNo,cName,marks)
    {
        this.sName=sName;
        this.rollNo=rollNo;
        this.cName=cName;
        this.marks=marks;
    }

    // Create displayDetails() method
    displayDetails()
    {
        console.log(this.sName,this.rollNo,this.cName,this.marks)
    }

    // Create getResult() method
    getResult()
    {
        for(let x of this.marks)
        {
            if(x<35) return "Fail";
        return "Pass"
    }
}}

// Create at least three student instances
let stu1=new Student("Rahul",1,"B.Tech",[23]);
let stu2=new Student("Pranav",2,"B.A",[60]);
let stu3=new Student("Anway",3,"B.Sc",[78]);

// Call their methods
stu1.displayDetails()
console.log(stu1.getResult());
stu2.displayDetails()
console.log(stu2.getResult());
stu3.displayDetails()
console.log(stu3.getResult());