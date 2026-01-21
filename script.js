let studentName = "Adamo Rao";
let studentAge = 18;   
let isEnrolled = true;
console.log(studentName);
console.log(studentAge);
console.log(isEnrolled);
let person = {
    firstName: "Adamo Rao",
    lastName: "The Great",
    age: 18,
}
console.log(person.firstName, person.lastName, person.age);
let courseName = "Fundamentals of JavaScript";
console.log;("I am enrolled in " + courseName);
let studentGrade = 87.5;
console.log("My grade is " + studentGrade);
let remoteClasses = true;
console.log("Is the class remote? " + remoteClasses);
let learnedSoFar = ["Variables", "Data Types", "Operators"];
console.log("Topics learned so far: " + learnedSoFar.join(", "));

// Arithmetic Operators
let a = 2;
let b = 34.5;
let c = 67;
let d = 138;
let e = 71;
console.log("Arithmetic Operators");
console.log(a + c); // Addition
console.log(e - a); // Subtraction
console.log(b * a); // Multiplication
console.log(d / a); // Division

// Comparison Operators
let x = 55;
let y = 20;
console.log("Comparison Operators");
console.log("x > y =", x > y); // Greater than
console.log("x < y =", x < y); // Less than
console.log("x >= y =", x >= y); // Greater than or equal to
console.log("x <= y =", x <= y); // Less than or equal to
console.log("x == y =", x == y);    // Equal to
console.log("x != y =", x != y);    // Not equal to 

// Logical Operators
let isAdult = true;
let hasID = false;
console.log("Logical Operators");
console.log("isAdult && hasID =", isAdult && hasID);
console.log("isAdult || hasID =", isAdult || hasID);
console.log("NOT (!):", !isAdult);
