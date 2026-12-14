let obj={
    name: "Priya",
    basicSalary: 40000,
    bonus: 8000,
    
    printSalary:function(){
        console.log(this);
        console.log(this.basicSalary);

        let arrowFunc=()=>{
            console.log(this);
            console.log(this.bonus);
        }
        arrowFunc();
    }
}

obj.printSalary();

function cFunction(name,age,city)
{
    this.name=name;
    this.age=age;
    this.city=city;
    console.log("Yes my function was executed");
    return 90;
}

let myObj=new cFunction("Rajat",20,"pune");
console.log(myObj);