const editForm = document.querySelector("#editStudentForm");
const editFullName = document.querySelector("#editFullName");
const editEmail = document.querySelector("#editEmail");
const editPhone = document.querySelector("#editPhone");
const editGender = document.querySelector("#editGender");
const editCourse = document.querySelector("#editCourse");
const editDob = document.querySelector("#editDob");
const editAddress = document.querySelector("#editAddress");
const editCity = document.querySelector("#editCity");
const editState = document.querySelector("#editState");
const editPincode = document.querySelector("#editPincode");
const editPhoto = document.querySelector("#editPhoto");
const editSuccessMessage = document.querySelector("#editSuccessMessage");
const urlParams = new URLSearchParams(window.location.search);
const studentId = urlParams.get("id");

const editPreviewPhoto = document.querySelector("#editPreviewPhoto");
const editPreviewName = document.querySelector("#editPreviewName");
const editPreviewCourse = document.querySelector("#editPreviewCourse");
const editPreviewEmail = document.querySelector("#editPreviewEmail");
const editPreviewPhone = document.querySelector("#editPreviewPhone");
const editPreviewAddress = document.querySelector("#editPreviewAddress");

editForm.addEventListener("submit", function(event){
    event.preventDefault();

    let isValid = true;
    editSuccessMessage.innerText = "";
    clearAllEditErrors();

    if(editFullName.value.trim() === ""){
        showError(editFullName, "editFullNameError", "*Full name is required");
        isValid = false;
    }

    if(editEmail.value.trim() === ""){
        showError(editEmail, "editEmailError", "*Email is required");
        isValid = false;
    }
    else if(!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(editEmail.value.trim())){
        showError(editEmail, "editEmailError", "*Please enter a valid Gmail address");
        isValid = false;
    }

    if(editPhone.value.trim() === ""){
        showError(editPhone, "editPhoneError", "*Phone no. is required");
        isValid = false;
    }
    else if(!/^[0-9]{10}$/.test(editPhone.value.trim())){
        showError(editPhone, "editPhoneError", "*Phone no. must be of 10 digits");
        isValid = false;
    }

    if(editGender.value === ""){
        showError(editGender, "editGenderError", "*Please select gender");
        isValid = false;
    }

    if(editCourse.value === ""){
        showError(editCourse, "editCourseError", "*Please select course");
        isValid = false;
    }

    if(editDob.value === ""){
        showError(editDob, "editDobError", "*Date of birth is required");
        isValid = false;
    }
    else if(new Date(editDob.value) > new Date("2010-12-31")){
        showError(editDob, "editDobError", "*Invalid date of birth");
        isValid = false;
    }

    if(editAddress.value.trim() === ""){
        showError(editAddress, "editAddressError", "*Address is required");
        isValid = false;
    }

    if(editCity.value.trim() === ""){
        showError(editCity, "editCityError", "*City is required");
        isValid = false;
    }

    if(editState.value.trim() === ""){
        showError(editState, "editStateError", "*State is required");
        isValid = false;
    }

    if(editPincode.value.trim() === ""){
        showError(editPincode, "editPincodeError", "*Pincode is required");
        isValid = false;
    }
    else if(!/^[0-9]{6}$/.test(editPincode.value.trim())){
        showError(editPincode, "editPincodeError", "*Pincode must be 6 digits");
        isValid = false;
    }

    if(editPhoto.files.length > 0 && !editPhoto.files[0].type.startsWith("image/")){
        showError(editPhoto, "editPhotoError", "*Photo must be an image file");
        isValid = false;
    }

    if(isValid){
    const studentData = {
        full_name: editFullName.value.trim(),
        email: editEmail.value.trim(),
        phone: editPhone.value.trim(),
        gender: editGender.value,
        course: editCourse.value,
        dob: editDob.value,
        address: editAddress.value.trim(),
        city: editCity.value.trim(),
        state: editState.value.trim(),
        pincode: editPincode.value.trim()
    };

    fetch("http://localhost:8080/api/students/" + studentId, {
        method: "PUT",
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
            editSuccessMessage.innerText = "Student updated successfully.";
            updatePreview();
        }
        else{
            editSuccessMessage.innerText = "Unable to update student. Please check the form.";
        }
    })
    .catch(function(){
        editSuccessMessage.innerText = "Backend server is not running.";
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

function clearAllEditErrors(){
    clearError(editFullName, "editFullNameError");
    clearError(editEmail, "editEmailError");
    clearError(editPhone, "editPhoneError");
    clearError(editGender, "editGenderError");
    clearError(editCourse, "editCourseError");
    clearError(editDob, "editDobError");
    clearError(editAddress, "editAddressError");
    clearError(editCity, "editCityError");
    clearError(editState, "editStateError");
    clearError(editPincode, "editPincodeError");
    clearError(editPhoto, "editPhotoError");
}

function allowOnlyNumbers(input){
    input.value = input.value.replace(/[^0-9]/g, "");
}

function updatePreview(){
    const nameValue = editFullName.value.trim() || "Student Name";
    const initials = nameValue.split(" ").map(function(word){
        return word.charAt(0);
    }).join("").substring(0, 2).toUpperCase();

    editPreviewPhoto.innerText = initials || "ST";
    editPreviewName.innerText = nameValue;
    editPreviewCourse.innerText = editCourse.value;
    editPreviewEmail.innerText = editEmail.value.trim() || "email@example.com";
    editPreviewPhone.innerText = editPhone.value.trim() || "Phone number";
    editPreviewAddress.innerText = (editCity.value.trim() || "City") + ", " + (editState.value.trim() || "State") + " - " + (editPincode.value.trim() || "Pincode");
}

function clearMessageAndPreview(input, errorId){
    clearError(input, errorId);
    editSuccessMessage.innerText = "";
    updatePreview();
}

editFullName.addEventListener("input", function(){
    clearMessageAndPreview(editFullName, "editFullNameError");
});

editEmail.addEventListener("input", function(){
    clearMessageAndPreview(editEmail, "editEmailError");
});

editPhone.addEventListener("input", function(){
    allowOnlyNumbers(editPhone);
    clearMessageAndPreview(editPhone, "editPhoneError");
});

editGender.addEventListener("change", function(){
    clearMessageAndPreview(editGender, "editGenderError");
});

editCourse.addEventListener("change", function(){
    clearMessageAndPreview(editCourse, "editCourseError");
});

editDob.addEventListener("change", function(){
    clearMessageAndPreview(editDob, "editDobError");
});

editAddress.addEventListener("input", function(){
    clearMessageAndPreview(editAddress, "editAddressError");
});

editCity.addEventListener("input", function(){
    clearMessageAndPreview(editCity, "editCityError");
});

editState.addEventListener("input", function(){
    clearMessageAndPreview(editState, "editStateError");
});

editPincode.addEventListener("input", function(){
    allowOnlyNumbers(editPincode);
    clearMessageAndPreview(editPincode, "editPincodeError");
});

editPhoto.addEventListener("change", function(){
    clearError(editPhoto, "editPhotoError");
    editSuccessMessage.innerText = "";
});

document.querySelector(".cancel-btn").addEventListener("click", function(){
    window.location.href = "viewStudent.html";
});
function loadStudentForEdit(id){
    fetch("http://localhost:8080/api/students/" + id)
        .then(function(response){
            return response.json();
        })
        .then(function(result){
            if(result.status){
                const student = result.data;

                editFullName.value = student.full_name;
                editEmail.value = student.email;
                editPhone.value = student.phone;
                editGender.value = student.gender;
                editCourse.value = student.course;
                editDob.value = student.dob;
                editAddress.value = student.address;
                editCity.value = student.city;
                editState.value = student.state;
                editPincode.value = student.pincode;

                updatePreview();
            }
            else{
                editSuccessMessage.innerText = "Student not found.";
            }
        })
        .catch(function(){
            editSuccessMessage.innerText = "Backend server is not running.";
        });
}

if(studentId){
    loadStudentForEdit(studentId);
}
else{
    editSuccessMessage.innerText = "No student selected for editing.";
}

updatePreview();
