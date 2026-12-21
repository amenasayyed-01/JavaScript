// Classes are templates used to create objects.

class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

let student1 = new Student("Amena", 20);

console.log(student1.name);
console.log(student1.age);