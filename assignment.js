// SECTION 1 : Primitive Data Types

// 1. String length
let str = "JavaScript";
console.log(str.length);

// 2. Check number
function checkNumber(value) 
{
    return !isNaN(value);
}

console.log(checkNumber(25));
console.log(checkNumber("25"));

// 3. Convert string to number
let num = Number("123");
console.log(num);

// 4. Compare two numbers
let a = 10;
let b = 20;

if (a > b) 
{
    console.log("Greater");
}
else if (a < b) 
{
    console.log("Smaller");
} else 
{
    console.log("Equal");
}

// 5. Join first and last name
let first = "Rahul";
let last = "Sharma";
console.log(first + " " + last);

// Function example
function add(a, b) 
{
    return a + b;
}

console.log(add(10, 20));

// Arrow function
const square = (n) => n * n;
console.log(square(5));

// SECTION 2 : Functions

// 1. Function to add two numbers
function add(a, b) 
{
    return a + b;
}

console.log("Addition:", add(10, 20));


// 2. Arrow function that returns square
const sqre = (num) => num * num;

console.log("Square:", sqre(5));


// 3. Lambda function to check even or odd
const checkEvenOdd = (num) => {
    if (num % 2 === 0) 
    {
        return "Even";
    } 
    else 
    {
        return "Odd";
    }
};

console.log(checkEvenOdd(6));
console.log(checkEvenOdd(7));


// 4. Function to convert temperature
function celsiusToFahrenheit(c) 
{
    return (c * 9/5) + 32;
}

function fahrenheitToCelsius(f) 
{
    return (f - 32) * 5/9;
}

console.log("Celsius to Fahrenheit:", celsiusToFahrenheit(30));
console.log("Fahrenheit to Celsius:", fahrenheitToCelsius(86));


// 5. Convert normal function to arrow function

// Normal function
function multiply(a, b) 
{
    return a * b;
}

// Arrow function version
const multiplyArrow = (a, b) => a * b;

console.log("Multiply:", multiplyArrow(5, 4));