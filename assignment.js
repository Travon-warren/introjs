/*
Unit 01 - Intro to JavaScript - Block 01 - Variables, Syntax, Comments
Pair Programming Lab: Variables Boot Camp
Names: ______________________  ______________________  (______________________)
*/

console.log("\n=== PART A: Stop Repeating Yourself (Variables) ===\n");

// ------------------------------------------------------------
// 1) Repetition Fix
// ------------------------------------------------------------

let msgWelcome = "Welcome!";
let msgRules = "Here are the rules...";
let msgKind = "Be kind.";

console.log(msgWelcome);
console.log(msgRules);
console.log(msgKind);
console.log(msgWelcome);
console.log(msgRules);
console.log(msgKind);

console.log("\n=== PART B: let vs const (and Reassignment) ===\n");

// ------------------------------------------------------------
// 2) let Practice
// ------------------------------------------------------------

let nickname = "Ace";
console.log("nickname =", nickname);

nickname = "Wizard";
console.log("nickname =", nickname);

// ------------------------------------------------------------
// 3) const Practice
// ------------------------------------------------------------

const schoolName = "Warren Central";
console.log("schoolName =", schoolName);

console.log("\n=== PART C: Syntax + Comments (Fix the Broken Code) ===\n");

// ------------------------------------------------------------
// 4) Fix the broken lines
// ------------------------------------------------------------

// console.log("This string never closes");
// console.log('This one also never closes');
// console.log("Missing a parenthesis");
// console.log("console.log needs parentheses");
// console.log("Extra parenthesis");

// ------------------------------------------------------------
// 5) Comment Check
// ------------------------------------------------------------

// This creates a variable named city and stores a string inside it.
let city = "Indianapolis";

// This prints the label "city =" and the value stored in city.
console.log("city =", city);

console.log("\n=== PART D: Naming Rules + Clean Output ===\n");

// ------------------------------------------------------------
// 6) Good variable names
// ------------------------------------------------------------

let firstName = "John";
let lastName = "Doe";
let classPeriod = "2nd";

console.log("firstName =", firstName);
console.log("lastName =", lastName);
console.log("classPeriod =", classPeriod);

// ------------------------------------------------------------
// 7) Identifiers: what's allowed?
// ------------------------------------------------------------

// 7a) let 2cool = "nope";        // YES / NO: NO
// 7b) let my_name = "ok";        // YES / NO: YES
// 7c) let class = "reserved";    // YES / NO: NO
// 7d) let firstName = "ok";      // YES / NO: YES
// 7e) let $total = 10;           // YES / NO: YES

console.log("\n=== PART E: Final Team Challenge (All Variables, No New Tools) ===\n");

// ------------------------------------------------------------
// 8) Profile Printout
// ------------------------------------------------------------

const courseTitle = "Intro to JavaScript";
let studentOne = "John";
let studentTwo = "Doe";
const assignmentName = "Variables Boot Camp";
let status = "IN PROGRESS";

console.log("Course:", courseTitle);
console.log("Assignment:", assignmentName);
console.log("Pair:", studentOne, "&", studentTwo);
console.log("Status:", status);

status = "DONE";
console.log("Status:", status);
