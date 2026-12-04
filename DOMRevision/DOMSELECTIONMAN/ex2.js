let students=document.querySelectorAll('.student');
console.log(students);

console.log(students.length);

students.forEach(function(e){
    if(textContent>5){
        console.log(e.style.color="red");
    }
    else {
        console.log(e.style.color="green")
    }
   
})

let student1=students[0];
console.dir(student1.style);

student1.style.borderRadius="10%"
student1.style.color="green"

students[3].style.backgroundColor="blue"

