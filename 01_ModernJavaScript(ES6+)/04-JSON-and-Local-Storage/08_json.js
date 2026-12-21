// JSON is used to store and exchange data in a text format.

let student = {
    name: "Amena",
    age: 20
};

let jsonData = JSON.stringify(student);

console.log(jsonData);
console.log(JSON.parse(jsonData));