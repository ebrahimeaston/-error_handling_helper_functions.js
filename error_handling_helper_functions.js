// TODO: Create a function that validates user input
function validateInput(input) {
  if (typeof input === "undefined" || input === null) {
    return "Error: Input is required.";
  }
  if (typeof input !== "string") {
    return "Error: Input must be a string.";
  }
  if (input.trim() === "") {
    return "Error: Input cannot be empty.";
  }
  return "Valid input!";
}

// ✅ TODO: Create a function that demonstrates multiple error types
function demonstrateErrors(value) {
  try {

    if (value === "ref") {
      console.log(nonExistentVariable); 
    }

    if (value === "type") {
      let num = 42;
      num.toUpperCase(); 
    }

    if (value === "range") {
      let arr = new Array(-5)
    }

    console.log("No errors encountered.");
  } catch (error) {
    console.error(`Caught ${error.name}: ${error.message}`);
  }
}

// TODO: Create a collection of helper functions for string manipulation
const stringHelpers = {
  capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },
  reverse(str) {
    return str.split("").reverse().join("");
  },
  countWords(str) {
    return str.trim().split(/\s+/).length;
  },
  isPalindrome(str) {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    return cleaned === cleaned.split("").reverse().join("");
  }
};

// TODO: Create helper functions for array operations
const arrayHelpers = {
  sum(arr) {
    return arr.reduce((acc, val) => acc + val, 0);
  },
  average(arr) {
    return this.sum(arr) / arr.length;
  },
  max(arr) {
    return Math.max(...arr);
  },
  min(arr) {
    return Math.min(...arr);
  },
  unique(arr) {
    return [...new Set(arr)];
  }
};

// TESTING SECTION
console.log(validateInput("Hello World")); 
console.log(validateInput(123)); 

demonstrateErrors("ref");   
demonstrateErrors("type");  
demonstrateErrors("range"); 

console.log(stringHelpers.capitalize("hello"));
console.log(stringHelpers.reverse("JavaScript"));
console.log(stringHelpers.countWords("This is a test sentence."));
console.log(stringHelpers.isPalindrome("Racecar"));

console.log(arrayHelpers.sum([1, 2, 3, 4]));
console.log(arrayHelpers.average([10, 20, 30]));
console.log(arrayHelpers.max([5, 10, 15]));
console.log(arrayHelpers.min([5, 10, 15]));
console.log(arrayHelpers.unique([1, 1, 2, 3, 3, 4]));
