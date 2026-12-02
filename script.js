
// Navigation between pages
function showPage(pageId) {
    let pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");
}

// Add new patient
function addPatient() {
    let name = prompt("Enter patient name:");
    let age = prompt("Enter patient age:");
    let department = prompt("Enter department:");

    if (!name || !age || !department) {
        alert("Please enter all patient details.");
        return;
    }

    if (!Number.isInteger(Number(age)) || Number(age) <= 0) {
        alert("Please enter a valid age.");
        return;
    }

    let table = document.getElementById("patientTable");

    let row = table.insertRow();

    let id = table.rows.length;

    row.innerHTML = `
        <td>${id}</td>
        <td>${escapeHTML(name)}</td>
        <td>${Number(age)}</td>
        <td>${escapeHTML(department)}</td>
    `;

    updatePatientCount();

    alert("Patient added successfully!");
}

// Prevent HTML injection
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

// Search patients
function searchPatients() {
    let input = document.getElementById("searchPatient")
        .value.toLowerCase();

    let rows = document.querySelectorAll("#patientTable tr");

    rows.forEach(row => {
        let name = row.cells[1].textContent.toLowerCase();

        row.style.display = name.includes(input) ? "" : "none";
    });
}

// Update patient count
function updatePatientCount() {
    let count = document.getElementById("patientTable").rows.length;

    document.getElementById("patientCount").textContent = count;
}
