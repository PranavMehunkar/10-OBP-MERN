function Student(name, rollNumber, course, marks1, marks2, marks3) {

    // Initialize instance properties
    this.name = name;
    this.rollNumber = rollNumber;
    this.course = course;
    this.marks1 = marks1;
    this.marks2 = marks2;
    this.marks3 = marks3;

    // Create displayDetails()
    this.displayDetails = function() {
        console.log("Name: " + this.name);
        console.log("Roll Number: " + this.rollNumber);
        console.log("Course: " + this.course);
        console.log("Marks 1: " + this.marks1);
        console.log("Marks 2: " + this.marks2);
        console.log("Marks 3: " + this.marks3);
    };

    // Create calculateTotal()
    this.calculateTotal = function() {
        return this.marks1 + this.marks2 + this.marks3;
    };

    // Create calculatePercentage()
    this.calculatePercentage = function() {
        return (this.calculateTotal() / 300) * 100;
    };

    // Create calculateGrade()
    this.calculateGrade = function() {
        let percentage = this.calculatePercentage();

        if (percentage >= 90) {
            return "A";
        } 
        else if (percentage >= 75) {
            return "B";
        } 
        else if (percentage >= 60) {
            return "C";
        } 
        else if (percentage >= 40) {
            return "D";
        } 
        else {
            return "Fail";
        }
    };

    // Create updateMarks()
    this.updateMarks = function(subject, newMarks) {

        if (subject === 1) {
            this.marks1 = newMarks;
        }
        else if (subject === 2) {
            this.marks2 = newMarks;
        }
        else if (subject === 3) {
            this.marks3 = newMarks;
        }
        else {
            console.log("Invalid subject!");
            return;
        }

        console.log("Marks updated successfully for " + this.name);
    };
}

// Create five student instances
const student1 = new Student("Rahul", 101, "B.Tech", 95, 90, 92);
const student2 = new Student("Priya", 102, "BCA", 75, 80, 85);
const student3 = new Student("Amit", 103, "B.Sc", 65, 70, 68);
const student4 = new Student("Sneha", 104, "B.Com", 45, 50, 55);
const student5 = new Student("Rohan", 105, "BBA", 25, 30, 35);

// Display student results
function displayResult(student) {
    student.displayDetails();

    console.log("Total Marks: " + student.calculateTotal());
    console.log("Percentage: " + student.calculatePercentage().toFixed(2) + "%");
    console.log("Grade: " + student.calculateGrade());

    console.log("---------------------------");
}

// Display all five students
console.log("----- STUDENT RESULTS -----");

displayResult(student1);
displayResult(student2);
displayResult(student3);
displayResult(student4);
displayResult(student5);

// Update marks for two students
console.log("----- UPDATING MARKS -----");

student2.updateMarks(1, 95);
student4.updateMarks(3, 85);

// Display updated results
console.log("----- UPDATED RESULTS -----");

displayResult(student2);
displayResult(student4);
