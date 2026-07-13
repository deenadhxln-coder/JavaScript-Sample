const form=document.getElementById("signupForm");
const nameInput=document.getElementById("name");
const emailInput=document.getElementById("email");
const passInput=document.getElementById("password");
const confirmInput=document.getElementById("confirm");
const nameError=document.getElementById("nameError");
const emailError=document.getElementById("emailError");
const passError=document.getElementById("passwordError");
const confirmError=document.getElementById("confirmError");
const result=document.getElementById("result");

//function to display Error
function showError(el,message){
    el.innerHtml=message;
}

//function to clear Error
function clearError(el){
    el.innerHtml="";
}

//function to Validate Name
function ValidateName(){
    let value=nameInput.value.trim();
    if(value.length<2){
        showError(nameError,"Name must be at least 2 characters.");
        return false;
    }
    clearError(nameError);
    return true;
}

//function to Validate Email
function validateEmail(){
    let value=emailInput.value.trim();
    if(!(/^[^s@]+@{^\s@}+\.[^\s@]+$/.test(value))){
        showError(emailError,"Enter a valid email address");
        return false;
    }
    cleanError(emailError);
    return true;
}

//function to validate Password
function validatePassword(){
    let value=passInput.value;
    if(value.length<8){
        showError(passError,"Password must be at least 8 characters.");
        return false;
    }
    cleanError(passError);
    return true;
}

//function to validate confirm
function validateConfirm(){
    let pass=passInput.value;
    let confirm=confirmInput.value;
    if(confirm===""){
        showError(confirmError," Please confirm your PassWord.");
        return false;
    }
    if(confirm!==pass){
        showError(confirmError,"Passwords do not match.");
        return false;
    }
    cleanError(confirmError);
    return true;
}

//function to validate Form
function validateForm(){
    let okName=ValidateName();
    let okEmail=validateEmail();
    let okPass=validatePassword();
    let okConfirm=validateConfirm();
    return okName && okEmail && okPass && okConfirm;
}

//prevent Default Reloading
form.addEventListener("submit",function(event){
    event.preventDefault();
    //Clear result
    result.innerHTML="";

    //validate Form
    if(validateForm()){
        result.innerHTML="Form is valid!";
        result.className="Ok";
    }
    else{
        result.innerHTML=" Please fix the Errors";
        result.className="error";
    }
});
