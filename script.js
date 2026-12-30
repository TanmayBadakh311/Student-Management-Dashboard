const API = "http://localhost:3000/api/students";

const table = document.getElementById("studentTable");
const message = document.getElementById("message");
const total = document.getElementById("total");
const buttons = document.querySelectorAll("button");

let requestId = 0;

async function fetchJSON(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("HTTP Error: " + response.status);
    }

    return response.json();
}

async function loadCount() {
    try {
        const data = await fetchJSON(API + "/count");
        total.textContent = data.total;
    } catch (error) {
        total.textContent = "Unavailable";
        message.textContent = "Error loading total: " + error.message;
    }
}

async function fetchStudents(url) {
    const currentRequest = ++requestId;

    message.textContent = "Loading students...";
    table.innerHTML = "";

    buttons.forEach(button => button.disabled = true);

    try {
        const students = await fetchJSON(url);

        if (currentRequest !== requestId) return;

        table.innerHTML = "";

        students.forEach(student => {
            const row = document.createElement("tr");

            const values = [
                student.id,
                student.name,
                student.course,
                student.status
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            table.appendChild(row);
        });

        message.textContent = students.length
            ? "Students loaded successfully"
            : "No students found";

    } catch (error) {
        if (currentRequest === requestId) {
            message.textContent = "Error: " + error.message;
        }
    } finally {
        if (currentRequest === requestId) {
            buttons.forEach(button => button.disabled = false);
        }
    }
}

function loadStudents() {
    fetchStudents(API);
}

function loadActive() {
    fetchStudents(API + "/active");
}

function loadInactive() {
    fetchStudents(API + "/inactive");
}

loadCount();