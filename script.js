var nameError=document.getElementById("name-error");
var emailError=document.getElementById("email-error");
var phoneError=document.getElementById("phone-error");
var messageError=document.getElementById("message-error");
var submitError=document.getElementById("submit-error");

function validateName() {
        let name=this.value;
        // console.log(this.value);
        
    if(name.length == 0){
        nameError.textContent="Name is required";
        return false;
    }
    if (!name.match(/^[A-Za-z]*\s{1}[a-za-z]*$/)) {
        nameError.textContent="Write full name";
        return false;
    }


    nameError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
    
}

function validatePhone(a){
    let phone=this.value;
    console.log(phone);
    
    if (phone.length==0) {
        phoneError.textContent="Phone number is required";
        return false;
    }
    if (phone.length!=10) {
        phoneError.textContent="Phone number must be 10 digits";
        return false;
    }
    if (!phone.match(/^[0-9]{10}$/)) {
        phoneError.textContent="Only digits";
        return false;
    }
    phoneError.innerHTML='<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validateEmail() {
    let email=this.value;
    if (email==='') {
        emailError.textContent="Email is required";
        return false;
    }
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        emailError.textContent="Invalid Email";
        return false;
    }
    emailError.innerHTML='<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validateMessage(e) {
    let message=this.value;
    console.log(message.length);
    
    var required=30;
    var left=required-message.length;
    console.log(left);
    
    if (left>=1) {
        messageError.innerHTML=left+' characters required';
        return false;
    } 
    if (left <1 && e.key !== "Backspace" && e.key !== "Delete") {
        e.preventDefault();
        console.log("e.def");
        
    }
    messageError.innerHTML='<i class="fa-solid fa-circle-check"></i>';
    return true;
    
}

document.getElementById("contact-name").addEventListener("keydown",validateName);

document.getElementById("contact-phone").addEventListener("input",validatePhone);

document.getElementById("contact-email").addEventListener("input",validateEmail);

document.getElementById("contact-message").addEventListener("keyup",validateMessage);

function validateForm() {
    if (!validateName() || !validatePhone() || !validateEmail() || !validateName() || !validateMessage() ) {
        submitError.innerHTML = "Please fix error to submit";
        // return false;
    }
}

document.getElementById("submit-btn").addEventListener("click",validateForm);


// document.getElementById("submit-btn").addEventListener("click",function validateF(e){
//     if (!validateForm()) {
//         // e.preventDefault();
//     }
// })