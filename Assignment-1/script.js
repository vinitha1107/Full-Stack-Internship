
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let result = document.getElementById("result");

    if (name === "" || email === "" || message === "") {
        result.innerHTML = "Please fill all the fields!";
    } 
    else {
        result.innerHTML = "Thank you, " + name + "! Your message has been submitted.";
        this.reset();
    }

});
