// Select Form
const form = document.getElementById("gradeForm");

// Form Submit
form.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get Student Name
    const name = document.getElementById("name").value;

    // Get Marks
    const s1 = Number(document.getElementById("subject1").value);
    const s2 = Number(document.getElementById("subject2").value);
    const s3 = Number(document.getElementById("subject3").value);
    const s4 = Number(document.getElementById("subject4").value);
    const s5 = Number(document.getElementById("subject5").value);

    // Validate Marks
    if (
        s1 < 0 || s1 > 100 ||
        s2 < 0 || s2 > 100 ||
        s3 < 0 || s3 > 100 ||
        s4 < 0 || s4 > 100 ||
        s5 < 0 || s5 > 100
    ) {
        alert("Please enter marks between 0 and 100.");
        return;
    }

    // Calculate Total
    const total = s1 + s2 + s3 + s4 + s5;

    // Calculate Average
    const average = total / 5;

    // Grade
    let grade;

    if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else if (average >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    // Pass or Fail
    let result;

    if (
        s1 >= 35 &&
        s2 >= 35 &&
        s3 >= 35 &&
        s4 >= 35 &&
        s5 >= 35
    ) {
        result = "PASS ✅";
    } else {
        result = "FAIL ❌";
    }

    // Display Result
    document.getElementById("studentName").textContent =
        "Student: " + name;

    document.getElementById("total").textContent =
        "Total Marks : " + total + " / 500";

    document.getElementById("average").textContent =
        "Average : " + average.toFixed(2);

    document.getElementById("grade").textContent =
        "Grade : " + grade;

    document.getElementById("passFail").textContent =
        "Result : " + result;

});

// Reset Button
form.addEventListener("reset", function () {

    document.getElementById("studentName").textContent =
        "Student Name";

    document.getElementById("total").textContent =
        "Total Marks : 0";

    document.getElementById("average").textContent =
        "Average : 0";

    document.getElementById("grade").textContent =
        "Grade : -";

    document.getElementById("passFail").textContent =
        "Result : -";

});