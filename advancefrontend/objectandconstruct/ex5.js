function Student(name, rollNumber, course, marks) {

    // Initialize instance properties
    this.name = name;
    this.rollNumber = rollNumber;
    this.course = course;
    this.marks = marks;

    // Display student details
    this.displayDetails = function() {
        console.log("Student Name: " + this.name);
        console.log("Roll Number: " + this.rollNumber);
        console.log("Course: " + this.course);
        console.log("Marks: " + this.marks);
    };

    // Update student marks
    this.updateMarks = function(newMarks) {
        this.marks = newMarks;
        console.log(this.name + "'s marks updated successfully!");
    };

    // Calculate result
    this.calculateResult = function() {
        if (this.marks >= 35) {
            console.log("Result: Pass");
        } else {
            console.log("Result: Fail");
        }
    };
}

// Create three student instances
const student1 = new Student("Rahul", 101, "B.Tech", 85);
const student2 = new Student("Priya", 102, "BCA", 28);
const student3 = new Student("Amit", 103, "B.Sc", 65);

// Display student details
console.log("----- Student 1 -----");
student1.displayDetails();
student1.calculateResult();

console.log("----- Student 2 -----");
student2.displayDetails();
student2.calculateResult();

console.log("----- Student 3 -----");
student3.displayDetails();
student3.calculateResult();

// Update marks of one student
console.log("----- Updating Marks -----");
student2.updateMarks(55);

// Display updated information
console.log("----- Updated Student Details -----");
student2.displayDetails();
student2.calculateResult();
