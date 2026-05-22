// Create array
const numbers = [1, 2, 3, 4, 5];

// For loop
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// While loop countdown
let count = 5;

while (count >= 1) {
    console.log(count);
    count--;
}

// Print even numbers
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log("Even Number:", numbers[i]);
    }
}

// Calculate sum
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

console.log("Sum:", sum);