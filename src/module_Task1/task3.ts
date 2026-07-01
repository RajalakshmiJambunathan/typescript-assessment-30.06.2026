// Question 3
// Fill in the Missing Code

const companyName: string = "OpenAI";
const employeeId1: number = 101;
const basic_Salary: number = 28000;
const b_hra: number = 4000;
const medicalAllowance: number = 2000;


// Missing Line 1
const gross_Salary: number = 34000;

console.log("Company Name :", companyName);
console.log("Employee ID :", employeeId1);
console.log("Basic Salary :", basic_Salary);
console.log("HRA :", b_hra);
console.log("Medical Allowance :", medicalAllowance);
console.log("Gross Salary :", gross_Salary);

// Missing Line 2
if (gross_Salary > 34000) {
    console.log("Salary Grade : A");
} else {
    console.log("Salary Grade : B");
}

// Missing Line 3
const employee = {
    id: 101,
    name: "Alex",
    salary: 34000,
    rating: 6
};

console.log("Employee ID :", employee.id);
console.log("Employee Name :", employee.name);
console.log("Current Salary :", employee.salary);

// Missing Line 4
employee.salary = employee.salary + 3000;

console.log("Updated Salary :", employee.salary);

// Missing Line 5
const annualSalary = 444000;

console.log("Annual Salary :", annualSalary);

// Missing Line 6
if (annualSalary > 500000) {
    console.log("Bonus : Eligible");
} else {
    console.log("Bonus : Not Eligible");
}

// Missing Line 7
const taxes = 3700;

console.log("Tax Amount :", taxes);

// Missing Line 8
const net_Salary = 33300;

console.log("Net Salary :", net_Salary);

// Missing Line 9
if (employee.rating >= 7) {
    console.log("Performance Rating : Excellent");
} else {
    console.log("Performance Rating : Good");
}

// Missing Line 10
console.log("Final Employee Salary :", 33300);

console.log("Interview Completed");

//output

// // Company Name : OpenAI
// // Employee ID : 101
// // Basic Salary : 28000
// // HRA : 4000
// // Medical Allowance : 2000
// // Gross Salary : 34000
// // Salary Grade : B
// // Employee ID : 101
// // Employee Name : Alex
// // Current Salary : 34000
// // Updated Salary : 37000
// // Annual Salary : 444000
// // Bonus : Not Eligible
// // Tax Amount : 3700
// // Net Salary : 33300
// // Performance Rating : Good
// // Final Employee Salary : 33300
// // Interview Completed
