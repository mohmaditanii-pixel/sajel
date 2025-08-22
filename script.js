const studentForm = document.getElementById("addStudentForm");
const recordForm = document.getElementById("recordForm");
const studentSelect = document.getElementById("studentSelect");
const recordsTableBody = document.querySelector("#recordsTable tbody");

let students = [];
let records = [];

studentForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("studentName").value.trim();
    if (name && !students.includes(name)) {
        students.push(name);
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        studentSelect.appendChild(option);
        document.getElementById("studentName").value = "";
    } else {
        alert("الاسم موجود بالفعل أو غير صالح");
    }
});

recordForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const student = studentSelect.value;
    const sura = document.getElementById("suraName").value.trim();
    const date = document.getElementById("date").value;
    const notes = document.getElementById("notes").value.trim();

    if (student && sura && date) {
        const record = { student, sura, date, notes };
        records.push(record);
        addRecordToTable(record);
        recordForm.reset();
    } else {
        alert("يرجى ملء جميع الحقول المطلوبة");
    }
});

function addRecordToTable(record) {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${record.student}</td>
        <td>${record.sura}</td>
        <td>${record.date}</td>
        <td>${record.notes}</td>
    `;
    recordsTableBody.appendChild(row);
}
