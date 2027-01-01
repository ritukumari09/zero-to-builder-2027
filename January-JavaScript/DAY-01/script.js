// ==================================
// STUDENT PROFILE GENERATOR
// ==================================

// Student information
const fullName = "Ritu Kumari";
const age = 23;
const city = "Vadodara";

// Education details
const degree = "MCA";
const university = "Banasthali Vidyapith";

// Learning information
const learningGoal = "Full Stack Development";
const favouriteLanguage = "JavaScript";

// Career information
const availableForOpportunities = true;

// Calculations
const nextYearAge = age + 1;

// Display profile
console.log("================================");
console.log("       STUDENT PROFILE");
console.log("================================");

console.log(`Name: ${fullName}`);
console.log(`Age: ${age}`);
console.log(`Next Year Age: ${nextYearAge}`);
console.log(`City: ${city}`);
console.log(`Degree: ${degree}`);
console.log(`University: ${university}`);
console.log(`Learning: ${learningGoal}`);
console.log(`Language: ${favouriteLanguage}`);

console.log(
    `Open to opportunities: ${
        availableForOpportunities ? "Yes" : "No"
    }`
);

console.log("================================");