// For...in loop is used to access the keys of an object.

let student = {
    name: "Amena",
    age: 20,
    city: "Nashik"
};

for (let key in student) {
    console.log(key, student[key]);
}