const studentForm = document.querySelector("#studentForm");
const fullName = document.querySelector("#fullName");
const email = document.querySelector("#email");
const phone = document.querySelector("#phone");
const gender = document.querySelector("#gender");
const course = document.querySelector("#course");
const dob = document.querySelector("#dob");
const address = document.querySelector("#address");
const city = document.querySelector("#city");
const state = document.querySelector("#state");
const pincode = document.querySelector("#pincode");
const photo = document.querySelector("#photo");
const photoPreview = document.querySelector("#photoPreview");
const successMessage = document.querySelector("#successMessage");

studentForm.addEventListener("submit", function(event){
    event.preventDefault();

    let isValid = true;
    successMessage.innerText = "";
    
    clearAllErrors();

    if(fullName.value.trim() === ""){
        showError(fullName, "fullNameError", "*Full name is required");
        isValid = false;
    }

    if(email.value.trim() === ""){
        showError(email, "emailError", "*Email is required");
        isValid = false;
    }
    else if(!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email.value.trim())){
        showError(email, "emailError", "*Please enter a valid Gmail address");
        isValid = false;
    }

    if(phone.value.trim() === ""){
        showError(phone, "phoneError", "*Phone no. is required");
        isValid = false;
    }
    else if(!/^[0-9]{10}$/.test(phone.value.trim())){
        showError(phone, "phoneError", "*Phone no. must be of 10 digits");
        isValid = false;
    }

    if(gender.value === ""){
        showError(gender, "genderError", "*Please select gender");
        isValid = false;
    }

    if(course.value === ""){
        showError(course, "courseError", "*Please select course");
        isValid = false;
    }

    if(dob.value === ""){
        showError(dob, "dobError", "*Date of birth is required");
        isValid = false;
    }
    else if(new Date(dob.value) > new Date("2010-12-31")){
        showError(dob, "dobError", "*Invalid date of birth");
        isValid = false;
    }

    if(address.value.trim() === ""){
        showError(address, "addressError", "*Address is required");
        isValid = false;
    }

    if(city.value.trim() === ""){
        showError(city, "cityError", "*City is required");
        isValid = false;
    }

    if(state.value.trim() === ""){
        showError(state, "stateError", "*State is required");
        isValid = false;
    }

    if(pincode.value.trim() === ""){
        showError(pincode, "pincodeError", "*Pincode is required");
        isValid = false;
    }
    else if(!/^[0-9]{6}$/.test(pincode.value.trim())){
        showError(pincode, "pincodeError", "*Pincode must be 6 digits");
        isValid = false;
    }

    if(photo.files.length === 0){
        showError(photo, "photoError", "*Please upload a student photo");
        isValid = false;
    }
    else if(!photo.files[0].type.startsWith("image/")){
        showError(photo, "photoError", "*Photo must be an image file");
        isValid = false;
    }

    if(isValid){
    const studentData = {
        full_name: fullName.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        gender: gender.value,
        course: course.value,
        dob: dob.value,
        address: address.value.trim(),
        city: city.value.trim(),
        state: state.value.trim(),
        pincode: pincode.value.trim()
    };

    fetch("http://localhost:8080/api/students", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(studentData)
    })
    .then(function(response){
        return response.json();
    })
    .then(function(result){
        if(result.status){
            studentForm.reset();
            photoPreview.src = "";
            photoPreview.style.display = "none";
            successMessage.innerText = "Student saved successfully.";
        }
        else{
            successMessage.innerText = "Unable to save student. Please check the form.";
        }
    })
    .catch(function(){
        successMessage.innerText = "Backend server is not running.";
    });
}
});

function showError(input, errorId, message){
    input.classList.add("error");
    document.querySelector("#" + errorId).innerText = message;
}

function clearError(input, errorId){
    input.classList.remove("error");
    document.querySelector("#" + errorId).innerText = "";
}

function clearAllErrors(){
    clearError(fullName, "fullNameError");
    clearError(email, "emailError");
    clearError(phone, "phoneError");
    clearError(gender, "genderError");
    clearError(course, "courseError");
    clearError(dob, "dobError");
    clearError(address, "addressError");
    clearError(city, "cityError");
    clearError(state, "stateError");
    clearError(pincode, "pincodeError");
    clearError(photo, "photoError");
}

function allowOnlyNumbers(input){
    input.value = input.value.replace(/[^0-9]/g, "");
}

fullName.addEventListener("input", function(){
    clearError(fullName, "fullNameError");
    successMessage.innerText = "";
});

email.addEventListener("input", function(){
    clearError(email, "emailError");
    successMessage.innerText = "";
});

phone.addEventListener("input", function(){
    allowOnlyNumbers(phone);
    clearError(phone, "phoneError");
    successMessage.innerText = "";
});

gender.addEventListener("change", function(){
    clearError(gender, "genderError");
    successMessage.innerText = "";
});

course.addEventListener("change", function(){
    clearError(course, "courseError");
    successMessage.innerText = "";
});

dob.addEventListener("change", function(){
    clearError(dob, "dobError");
    successMessage.innerText = "";
});

address.addEventListener("input", function(){
    clearError(address, "addressError");
    successMessage.innerText = "";
});

city.addEventListener("input", function(){
    clearError(city, "cityError");
    successMessage.innerText = "";
});

state.addEventListener("input", function(){
    clearError(state, "stateError");
    successMessage.innerText = "";
});

pincode.addEventListener("input", function(){
    allowOnlyNumbers(pincode);
    clearError(pincode, "pincodeError");
    successMessage.innerText = "";
});

photo.addEventListener("change", function(){
    clearError(photo, "photoError");
    successMessage.innerText = "";

    if(photo.files.length > 0 && photo.files[0].type.startsWith("image/")){
        photoPreview.src = URL.createObjectURL(photo.files[0]);
        photoPreview.style.display = "block";
    }
    else{
        photoPreview.src = "";
        photoPreview.style.display = "none";
    }
});
