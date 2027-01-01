// Q1
// function totStudents(){
//     return new Promise(
//         (resolve,reject)=>{
//             setTimeout(
//                 function(){
//                     resolve(500)
//                 },2000
//             )
//         }
//     )
// }

// function totTeachers(){
//     return new Promise(
//         (resolve,reject)=>{
//             setTimeout(
//                 function(){
//                     resolve(35)
//                 },3000
//             )
//         }
//     )
// }

// function totCourses(){
//     return new Promise(
//         (resolve,reject)=>{
//             setTimeout(
//                 function(){
//                     resolve(20)
//                 },1000
//             )
//         }
//     )
// }

// function totDepartments(){
//     return new Promise(
//         (resolve,reject)=>{
//             setTimeout(
//                 function(){
//                     resolve(8)
//                 },2000
//             )
//         }
//     )
// }

// async function loadDashboard() {
//     try{
//         let resArray=await Promise.all([totStudents(),totTeachers(),totCourses(),totDepartments()]);
//         console.log(resArray);

//         let students=await totStudents();
//         let teachers=await totTeachers();
//         let stuandtea=await Promise.all([students+teachers]);
//         console.log(stuandtea)
//     }
//     catch(error){
//         console.log(error)
//     }
// }

// loadDashboard();

//Q2
// function downloadFile1() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("File 1 downloaded");
//         }, 2000);
//     });
// }

// function downloadFile2() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("File 2 downloaded");
//         }, 3000);
//     });
// }

// function downloadFile3() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("File 3 downloaded");
//         }, 1000);
//     });
// }

// function downloadFile4() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("File 4 downloaded");
//         }, 2000);
//     });
// }


// // PART A

// async function sequentialExecution() {

//     console.log("Sequential Execution Started");

//     let startTime = Date.now();

//     let result1 = await downloadFile1();
//     console.log(result1);

//     let result2 = await downloadFile2();
//     console.log(result2);

//     let result3 = await downloadFile3();
//     console.log(result3);

//     let result4 = await downloadFile4();
//     console.log(result4);

//     let endTime = Date.now();

//     let totalTime = (endTime - startTime) / 1000;

//     console.log("Sequential Total Time:", totalTime, "seconds");
// }

// // PART B

// async function parallelExecution() {

//     console.log("Parallel Execution Started");

//     let startTime = Date.now();

//     let results = await Promise.all([
//         downloadFile1(),
//         downloadFile2(),
//         downloadFile3(),
//         downloadFile4()
//     ]);

//     results.forEach((result) => {
//         console.log(result);
//     });

//     let endTime = Date.now();

//     let totalTime = (endTime - startTime) / 1000;

//     console.log("Parallel Total Time:", totalTime, "seconds");
// }


// // PART C

// async function compareExecution() {

//     await sequentialExecution();

//     console.log("----------------------------");

//     await parallelExecution();

// }

// compareExecution();

//Q3
// let promise1 = new Promise((resolve) => {
//     setTimeout(() => {
//         resolve("Promise 1 completed");
//     }, 1000);
// });

// let promise2 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         reject("Promise 2 failed");
//     }, 2000);
// });

// let promise3 = new Promise((resolve) => {
//     setTimeout(() => {
//         resolve("Promise 3 completed");
//     }, 3000);
// });

// Promise.all([promise1, promise2, promise3])

//     .then((results) => {
//         console.log("All Promises completed successfully");
//         console.log(results);
//     })

//     .catch((error) => {
//         console.log("Error:", error);
//     });

