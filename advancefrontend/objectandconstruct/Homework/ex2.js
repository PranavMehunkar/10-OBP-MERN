const employee1 = {
    name: "Aarav",
    taskScore: 85,
    attendanceScore: 90,
    projectScore: 80
};

const employee2 = {
    name: "Meera",
    taskScore: 75,
    attendanceScore: 95,
    projectScore: 88
};

const employee3 = {
    name: "Dev",
    taskScore: 92,
    attendanceScore: 85,
    projectScore: 90
};

// Create calculatePerformance()
function calculatePerformance(){
    console.log(this.taskScore);
    console.log(this.attendanceScoreScore);
    console.log(this.projectScore);
}

function calculatePerformance(){
    let average=(this.taskScore+this.attendanceScore+this.projectScore)/3;
    console.log(average.toFixed(2));
}

// Use call()
calculatePerformance.call(employee1)

// Use apply()
calculatePerformance.apply(employee2);

// Use bind()
let newFunc=calculatePerformance.bind(employee3);

newFunc();
newFunc();

// Create displayEmployeeName()
function displayEmployeeName(){
    console.log(this.name);
}

displayEmployeeName.call(employee1);
displayEmployeeName.call(employee2);
displayEmployeeName.call(employee3);