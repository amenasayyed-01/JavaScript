// Array methods are used to add or remove elements from an array.

let fruits = ["Apple", "Banana"];

fruits.push("Mango");       // Add at end
fruits.pop();               // Remove from end
fruits.unshift("Orange");  // Add at beginning
fruits.shift();             // Remove from beginning

console.log(fruits);
console.log(fruits.length);
console.log(fruits.includes("Apple"));
console.log(fruits.indexOf("Apple"));