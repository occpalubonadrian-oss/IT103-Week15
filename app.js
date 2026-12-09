
// IT103 - Week 15: Loops
// Prepared by: Kent Adrian Palubon

// STUDENT RECORDS ARRAY
let students = [
    { id: 301, name: "Kent Adrian Palubon", course: "BSIT", grade: 92 },
    { id: 302, name: "Central Cee", course: "BSIT", grade: 89 },
    { id: 303, name: "Olivia Martin", course: "BSED", grade: 95 },
    { id: 304, name: "Daniel Smith", course: "BEED", grade: 85 }
];

// 1. FOR LOOP
// Used when the number of repetitions is known.
let forOutput = "<h3>For Loop: Numbers 1 to 5</h3>";

for (let i = 1; i <= 5; i++) {
    forOutput += i + "<br>";
}

// 2. WHILE LOOP
// Used when repetition depends on a condition.
let whileOutput = "<h3>While Loop: Countdown</h3>";

let count = 5;

while (count >= 1) {
    whileOutput += count + "<br>";
    count--;
}

// 3. DO...WHILE LOOP
// Used when the code must run at least once.
let doOutput = "<h3>Do...While Loop: Attempts</h3>";

let attempt = 1;

do {
    doOutput += "Attempt " + attempt + "<br>";
    attempt++;
} while (attempt <= 3);

// Display Loop Examples
document.getElementById("loopOutput").innerHTML =
    forOutput + whileOutput + doOutput;

// 4. MULTIPLICATION TABLE USING NESTED LOOP
document.getElementById("generateBtn").addEventListener("click", function() {

    let number = Number(document.getElementById("numberInput").value);

    if (document.getElementById("numberInput").value === "") {
        alert("Please enter a number.");
        return;
    }

    let html = `<h3>Multiplication Table for ${number}</h3>`;
    html += "<table>";

    for (let row = 1; row <= 10; row++) {
        html += "<tr>";

        for (let col = 1; col <= 1; col++) {
            html += `<td>${number} x ${row} = ${number * row}</td>`;
        }

        html += "</tr>";
    }

    html += "</table>";

    document.getElementById("table").innerHTML = html;
});

// 5. DISPLAY STUDENT RECORDS USING FOR LOOP
let studentRows = "";

for (let i = 0; i < students.length; i++) {
    studentRows += `
        <tr>
            <td>${students[i].id}</td>
            <td>${students[i].name}</td>
            <td>${students[i].course}</td>
            <td>${students[i].grade}</td>
        </tr>
    `;
}

document.getElementById("studentRows").innerHTML = studentRows;
