/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here

var result = area / 2;
console.log(result);

// Problem -01 finished



/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here

if (money < 10000) {
  console.log("Chocolate");
} else if (money >= 10000 && money < 25000) {
  console.log("Cycle");
} else {
  console.log("Laptop");
}

// Problem -02 finished




/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here

for (var day = 1; day <= lastDay; day++) {
  if (day % 3 === 0) {
    console.log(day + " - " + "medicine");
  } else {
    console.log(day + " - " + "rest");
  }
}

// Problem -03 finished




/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here

if (
  fileName.includes(".pdf") ||
  fileName.includes(".docx") ||
  fileName.slice(0, 1) === "#"
) {
  console.log("Store");
} else {
  console.log("Delete");
}

// Problem -04 finished




/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhanku", roll: 1014, department: "cse" };

// var student = { name: "mewo", roll: 96, department: "cse" };

//write your code here

var Result =
  student.name + student.roll + "." + student.department + "@ph.ac.bd";

console.log(Result);

// Problem -05 finished




/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;

//write your code here

var p = startingSalary;
var r = 5 / 100;
var n = experience;

var totalSalary = p * (1 + r) ** n;
console.log(totalSalary.toFixed(2));

// Problem -06 finished
