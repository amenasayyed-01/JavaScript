// Object methods are functions stored inside an object.

let student = {
    name: "Amena",

    greet: function() {
        console.log("Hello " + this.name);
    }
};

student.greet();