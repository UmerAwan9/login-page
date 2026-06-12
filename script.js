let passwordInput = document.getElementById("password");
let toggleIcon = document.getElementById("togglePassword");

toggleIcon.addEventListener("click", function(){

    if(passwordInput.type === "password"){
        passwordInput.type = "text";
        toggleIcon.classList.remove("fa-eye");
        toggleIcon.classList.add("fa-eye-slash");
    }
    else{
        passwordInput.type = "password";
        toggleIcon.classList.remove("fa-eye-slash");
        toggleIcon.classList.add("fa-eye");
    }

});

document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Login Successfully!");

    this.reset(); 
});