let form =document.getElementById("registrationForm");
form.addEventListener("submit",function(event){
    event.preventDefault();

let name= document.getElementById("name").value;
if (name=== "") {
    alert("Please enter your name!");
    return;
}

let email= document.getElementById("email").value;
if (email=== "") {
    alert("Please enter your Email!");
    return;
}

let number = document.getElementById("number").value;
if (number === "") {
    alert("Please enter your Phone Number!");
    return;
}

let gender = document.querySelector('input[name="gender"]:checked');
if (gender === null) {
    alert("Please select your gender!");
    return;
}

let course  = document.getElementById("course").value;
if (course === "") {
    alert("Please enter your Course!");
    return;
}

alert("Registration Successful!");

})
