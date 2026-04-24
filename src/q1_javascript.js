// Question 1 - Functions and Conditionals
// Topic: Temperature Converter
//
// Task 1:
// Write a function called convertTemp that accepts two arguments:
//   - value: a numeric temperature value
//   - unit: a string, either "C" for Celsius or "F" for Fahrenheit
//
// The function should:
//   - Convert Celsius to Fahrenheit if unit is "C"  →  Formula: (value × 9/5) + 32
//   - Convert Fahrenheit to Celsius if unit is "F"  →  Formula: (value − 32) × 5/9
//   - Return -1 if unit is neither "C" nor "F"
//   - Round the result to 2 decimal places before returning

function convertTemp(value, unit) {
    // Add your code here
    // Check if value is a valid number
  if (typeof value !== "number") {
    return -1;
  }

  let result; //With let, variables stay inside {} blocks. Hence safer and more predictable than var.

  if (unit === "C") {
    // Celsius to Fahrenheit
    result = (value * 9 / 5) + 32;
  } else if (unit === "F") {
    // Fahrenheit to Celsius
    result = (value - 32) * 5 / 9;
  } else {
    // Invalid unit
    return -1;
  }

  // Round to 2 decimal places
 return  result.toFixed(2);
}


// Task 2:
// Call the function with the following inputs and print each result:
//   convertTemp(100, "C")      → Expected: 212.00
//   convertTemp(32, "F")       → Expected: 0.00
//   convertTemp(37, "C")       → Expected: 98.60
//   convertTemp("invalid","X") → Expected: -1

// Add your code here
console.log(convertTemp(100, "C"));     
console.log(convertTemp(32, "F"));    
console.log(convertTemp(37, "C"));      
console.log(convertTemp("invalid", "X")); 