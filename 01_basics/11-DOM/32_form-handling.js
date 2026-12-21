// Form handling is used to collect and process user input.

let form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;

    console.log(name);
});