// 1. Create a variable using var to store your name.
var myName = "Heron Luna";
console.log("Name:", myName);

// 2. Create a variable using let to store your age as a string.
let myAge = "21";
console.log("Age:", myAge);

// 3. Create a constant PI and try reassigning it (will cause error if uncommented).
const PI = 3.1416;
console.log("PI:", PI);
// PI = 3.15; // Uncomment to see the error

// 4. Create a boolean isStudent based on age.
let isStudent = (Number(myAge) < 25) ? true : false;
console.log("Is student:", isStudent);

// 5. Create an object person with nested properties.
let person = {
    firstName: "Heron",
    lastName: "Luna",
    address: {
        city: "Davao City",
        country: "Philippines"
    }
};
console.log("Person object:", person);

// 6. An array colors with at least 5 colors (one repeated).
let colors = ["Red", "Blue", "Green", "Red", "Yellow"];
console.log("Colors array:", colors);

// ------------------ Reverse and Transform ------------------
let words = ["apple", "banana", "grape"];
let transformedWords = [];

for (let i = 0; i < words.length; i++) {
    let reversedWord = "";
    for (let j = words[i].length - 1; j >= 0; j--) {
        reversedWord += words[i][j];
    }
    transformedWords.push(reversedWord.toUpperCase());
}
console.log("Transformed words:", transformedWords);

// ------------------ Filtering and Counting ------------------
let numbers = [12, 45, 67, 23, 90, 32, 11, 9, 28];
let filteredNumbers = [];

for (let num of numbers) {
    if (num % 2 === 0 && num > 20) {
        filteredNumbers.push(num);
    }
}

console.log(`Found ${filteredNumbers.length} numbers: [${filteredNumbers}]`);
