// Question 4 - Find and Fix the Bugs

const employee_Name: string = "Alex";
let totalSalary: number = 30000;
let completedTasks: number = 0;
let totalBonus: number = 0;
const workingDays: number = 5;

console.log("Employee :", employee_Name);

for (let day = 1; day <= workingDays; day++) {

    console.log("-------------------------");
    console.log("Working Day :", day);

    // BUG 1: Tasks are decreased instead of increased
    completedTasks = completedTasks + 2;

    console.log("Completed Tasks :", completedTasks);

    // BUG 2: Wrong condition
    if (completedTasks >= 6) {

        // BUG 3: Wrong bonus amount
        totalBonus = totalBonus + 1000;

        console.log("Daily Bonus : 1000");

    } else {

        // BUG 4: Wrong bonus calculation
        totalBonus = totalBonus + 0;

        console.log("Daily Bonus : Null");

    }
}

console.log("-------------------------");
console.log("Total Bonus :", totalBonus);

// BUG 5: Bonus deducted instead of added
totalSalary = totalSalary + totalBonus;

console.log("Updated Salary :", totalSalary);

// BUG 6: Wrong logical operator
if (
    totalSalary >= 35000 &&
    completedTasks >= 10
) {

    console.log("Performance : Excellent");

} else {

    console.log("Performance : Good");

}

// BUG 7: Incorrect final message
console.log("Interview pass");

// output

// Employee : Alex
// -------------------------
// Working Day : 1
// Completed Tasks : 2
// Daily Bonus : Null
// -------------------------
// Working Day : 2
// Completed Tasks : 4
// Daily Bonus : Null
// -------------------------
// Working Day : 3
// Completed Tasks : 6
// Daily Bonus : 1000
// -------------------------
// Working Day : 4
// Completed Tasks : 8
// Daily Bonus : 1000
// -------------------------
// Working Day : 5
// Completed Tasks : 10
// Daily Bonus : 1000
// -------------------------
// Total Bonus : 3000
// Updated Salary : 33000
// Performance : Good
// Interview pass