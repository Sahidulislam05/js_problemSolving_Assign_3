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



