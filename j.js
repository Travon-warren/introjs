/*
Unit 01 - Intro to JavaScript - Block 01 - Variables, Syntax, Comments
Guided Notes
*/

// ============================================================
// 0–3 min — Warm-Up: “Code déjà vu”
// Notice the repeated parts. What’s annoying about this?
// Variables help because they let us:
// ✅ store repeated values in one place
// ✅ update the value once and reuse it everywhere
// ============================================================

console.log("Welcome!");
console.log("Here are the rules...");
console.log("Be kind.");
console.log("Welcome!");
console.log("Here are the rules...");
console.log("Be kind.");

console.log("------------------------------------------------------------");

// TODO: Use variables to remove repetition.

let messageWelcome = "Welcome!";
let messageRules = "Here are the rules...";
let messageKind = "Be kind.";

console.log(messageWelcome);
console.log(messageRules);
console.log(messageKind);
console.log(messageWelcome);
console.log(messageRules);
console.log(messageKind);

console.log("------------------------------------------------------------");

// ============================================================
// 3–7 min — What is a variable?
// A variable is a(n) container that stores a value.
// We create one by declaring it.
//
// Two big reasons we use variables:
// 1) Organization: keeps code clean and readable
// 2) Reuse: change it once and it updates everywhere.
// ============================================================

// ============================================================
// 7–12 min — Variable keywords
// let = used when the value might change
// const = used when the value should stay the same
// (We usually avoid var because it can cause confusing behavior)
// ============================================================

let username = "Ada";
console.log("username =", username);

username = "Grace";
console.log("username =", username);

const school = "Warren Central";
console.log("school =", school);

// IMPORTANT:
// If you try to reassign a const, it will cause an error.

// ============================================================
// 12–18 min — Syntax basics (how JS is shaped)
// - A statement often ends with a semicolon.
// - JavaScript is case sensitive (A != a).
// - Strings need quotes: " " or ' '.
// - Parentheses ( ) are used for function calls.
// - Single-line comments start with //.
// - Multi-line comments start with /* and end with */.
// ============================================================

// Fixed versions (don’t leave them uncommented):
// console.log("This quote never closes");
// console.log('This one also never closes');
// console.log("Missing a parenthesis");
// console.log("console.log needs parentheses");

// ============================================================
// 18–26 min — Creating variables (declare + assign)
// - Cannot start with a number
// - Cannot be a JavaScript keyword
// - Use camelCase: likeThisExample
// ============================================================

// TODO 1
let firstName = "John";

// TODO 2
const courseName = "Intro to JavaScript";

// TODO 3
console.log("firstName =", firstName);
console.log("courseName =", courseName);

// TODO 4
firstName = "Alex";
console.log("firstName =", firstName);

// TODO 5 (do not leave uncommented)
// courseName = "Something Else";


// ============================================================
// 26–30 min — Comments as “explaining your thinking”
// ============================================================

// This creates a variable named city and stores a string inside it.
let city = "Indianapolis";

// This prints the label and the value stored in city.
console.log("city =", city);

console.log("------------------------------------------------------------");
