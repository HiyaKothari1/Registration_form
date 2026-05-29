const searchInput = document.querySelector("#studentSearch");
const courseFilter = document.querySelector("#courseFilter");
const genderFilter = document.querySelector("#genderFilter");
const tableBody = document.querySelector("#studentTableBody");
const tableInfo = document.querySelector("#tableInfo");
const exportBtn = document.querySelector(".export-btn");
const sidebarExportBtn = document.querySelector("#sidebarExportBtn");
function getStudentRows(){
    return Array.from(tableBody.querySelectorAll("tr")).filter(function(row){
        return !row.classList.contains("no-record-row");
    });
}

function filterStudents(){
    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCourse = courseFilter.value;
    const selectedGender = genderFilter.value;
    let visibleCount = 0;

    getStudentRows().forEach(function(row){
        const rowText = row.innerText.toLowerCase();
        const course = row.dataset.course;
        const gender = row.dataset.gender;

        const matchesSearch = rowText.includes(searchValue);
        const matchesCourse = selectedCourse === "" || course === selectedCourse;
        const matchesGender = selectedGender === "" || gender === selectedGender;

        if(matchesSearch && matchesCourse && matchesGender){
            row.style.display = "";
            visibleCount++;
        }
        else{
            row.style.display = "none";
        }
    });

    showNoRecordMessage(visibleCount);
    updateTableInfo(visibleCount);
}

function showNoRecordMessage(visibleCount){
    const existingMessage = tableBody.querySelector(".no-record-row");

    if(visibleCount === 0 && !existingMessage){
        const messageRow = document.createElement("tr");
        messageRow.className = "no-record-row";
        messageRow.innerHTML = '<td colspan="9">No students found</td>';
        tableBody.appendChild(messageRow);
    }
    else if(visibleCount > 0 && existingMessage){
        existingMessage.remove();
    }
}

function updateTableInfo(visibleCount){
    const totalRows = getStudentRows().length;

    if(totalRows === 0){
        tableInfo.innerText = "No entries available";
    }
    else{
        tableInfo.innerText = "Showing " + visibleCount + " of " + totalRows + " entries";
    }
}

function setupDeleteButtons(){
    const deleteButtons = document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(function(button){
        button.addEventListener("click", function(){
            const studentId = button.dataset.id;
            const shouldDelete = confirm("Are you sure you want to delete this student?");

            if(!shouldDelete){
                return;
            }

            fetch("http://localhost:8080/api/students/" + studentId, {
                method: "DELETE"
            })
            .then(function(response){
                return response.json();
            })
            .then(function(result){
                if(result.status){
                    button.closest("tr").remove();
                    filterStudents();
                }
                else{
                    alert("Unable to delete student.");
                }
            })
            .catch(function(){
                alert("Backend server is not running.");
            });
        });
    });
}

function exportTableToExcel(){
    let csvContent = "ID,Full Name,Email,Phone,Course,City,Joined On\n";

    getStudentRows().forEach(function(row){
        if(row.style.display === "none"){
            return;
        }

        const cells = row.querySelectorAll("td");

        const rowData = [
            cells[0].innerText,
            cells[2].innerText,
            cells[3].innerText,
            cells[4].innerText,
            cells[5].innerText,
            cells[6].innerText,
            cells[7].innerText
        ].map(function(value){
            return '"' + value.replace(/"/g, '""') + '"';
        });

        csvContent += rowData.join(",") + "\n";
    });

    const file = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const link = document.createElement("a");
    const fileUrl = URL.createObjectURL(file);

    link.href = fileUrl;
    link.download = "students.csv";
    link.click();

    URL.revokeObjectURL(fileUrl);
}
function loadStudents(){
    fetch("http://localhost:8080/api/students")
        .then(function(response){
            return response.json();
        })
        .then(function(result){
            if(result.status){
                renderStudents(result.data);
                setupDeleteButtons();
                filterStudents();
            }
        })
        .catch(function(){
            tableBody.innerHTML = '<tr class="no-record-row"><td colspan="9">Unable to load students from backend</td></tr>';
            tableInfo.innerText = "No entries available";
        });
}

function renderStudents(students){
    tableBody.innerHTML = "";

    students.forEach(function(student, index){
        const initials = student.full_name
            .split(" ")
            .map(function(word){
                return word.charAt(0);
            })
            .join("")
            .substring(0, 2)
            .toUpperCase();

        const joinedDate = student.created_at
            ? student.created_at.substring(0, 10)
            : "";

        const row = document.createElement("tr");
        row.dataset.course = student.course;
        row.dataset.gender = student.gender;

        row.innerHTML =
            "<td>" + (index + 1) + "</td>" +
            '<td><div class="student-photo">' + initials + "</div></td>" +
            "<td>" + student.full_name + "</td>" +
            "<td>" + student.email + "</td>" +
            "<td>" + student.phone + "</td>" +
            "<td>" + student.course + "</td>" +
            "<td>" + student.city + "</td>" +
            "<td>" + joinedDate + "</td>" +
            '<td>' +
                '<a class="action-btn edit-btn" href="editStudents.html?id=' + student.id + '"><i class="fa-solid fa-pen-to-square"></i></a>' +
                '<button class="action-btn delete-btn" type="button" data-id="' + student.id + '"><i class="fa-solid fa-trash"></i></button>' +
            "</td>";

        tableBody.appendChild(row);
    });
}
searchInput.addEventListener("input", filterStudents);
courseFilter.addEventListener("change", filterStudents);
genderFilter.addEventListener("change", filterStudents);
exportBtn.addEventListener("click", exportTableToExcel);
sidebarExportBtn.addEventListener("click", function(event){
    event.preventDefault();
    exportTableToExcel();
});

loadStudents();
