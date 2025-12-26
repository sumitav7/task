const students = [
    { name: "Sumita", marks: 88 },
    { name: "Roshani", marks: 77 },
    { name: "Honey", marks: 90 },
    { name: "Jaydip", marks: 34 },
    { name: "Darshan", marks: 64 }
];

function calculateGrade(marks) {
    if (marks >= 90) return "A+";
    if (marks >= 80) return "A";
    if (marks >= 70) return "B";
    if (marks >= 60) return "C";
    if (marks >= 50) return "D";
    return "F";
}

const updatedStudents = students.map(student => ({
    ...student,
    grade: calculateGrade(student.marks)
}));

const sortedStudents = [...updatedStudents].sort((a, b) => b.marks - a.marks);

const marksArray = sortedStudents.map(s => s.marks);

const total = marksArray.reduce((sum, m) => sum + m, 0);
const average = (total / marksArray.length).toFixed(2);
const maxMarks = Math.max(...marksArray);
const minMarks = Math.min(...marksArray);

document.getElementById("avg").textContent = average;
document.getElementById("max").textContent = maxMarks;
document.getElementById("min").textContent = minMarks;

const passingStudents = sortedStudents.filter(s => s.marks >= 50);
const failingStudents = sortedStudents.filter(s => s.marks < 50);

const table = document.getElementById("studentTable");

sortedStudents.forEach(student => {
    const row = table.insertRow();
    row.insertCell(0).textContent = student.name;
    row.insertCell(1).textContent = student.marks;
    row.insertCell(2).textContent = student.grade;
    row.insertCell(3).innerHTML =
        student.marks >= 50
            ? "<span class='pass'>Pass</span>"
            : "<span class='fail'>Fail</span>";
});

const passList = document.getElementById("passing");
passingStudents.forEach(s => {
    const li = document.createElement("li");
    li.textContent = `${s.name} - ${s.marks} (${s.grade})`;
    passList.appendChild(li);
});

const failList = document.getElementById("failing");
failingStudents.forEach(s => {
    const li = document.createElement("li");
    li.textContent = `${s.name} - ${s.marks} (${s.grade})`;
    failList.appendChild(li);
});
