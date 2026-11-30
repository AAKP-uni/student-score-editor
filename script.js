const tableBody = document.getElementById("studentTableBody");
const message = document.getElementById("message");

// Calculate the grade from the student's total score.
function getGrade(total) {
  if (total >= 80) return "A";
  if (total >= 70) return "B";
  if (total >= 60) return "C";
  if (total >= 50) return "D";
  return "F";
}

// Display all students in the table.
function displayStudents() {
  tableBody.innerHTML = "";

  students.forEach(function (student, index) {
    const total = student.midterm + student.final;
    const grade = getGrade(total);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.id}</td>
      <td class="student-name">${student.name}</td>
      <td class="editable-score" data-index="${index}" data-score="midterm" tabindex="0" aria-label="Edit midterm score for ${student.name}">${student.midterm}</td>
      <td class="editable-score" data-index="${index}" data-score="final" tabindex="0" aria-label="Edit final score for ${student.name}">${student.final}</td>
      <td class="total-cell">${total}</td>
      <td class="grade-cell"><span class="grade-badge grade-${grade}">${grade}</span></td>
    `;
    tableBody.appendChild(row);
  });

  addEditEvents();
}

// Turn a score cell into a number input when the user clicks it.
function addEditEvents() {
  const scoreCells = document.querySelectorAll(".editable-score");

  scoreCells.forEach(function (cell) {
    cell.addEventListener("click", function () {
      startEditing(cell);
    });

    cell.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        startEditing(cell);
      }
    });
  });
}

function startEditing(cell) {
  // Do not create another input if this cell is already being edited.
  if (cell.querySelector("input")) return;

  const studentIndex = Number(cell.dataset.index);
  const scoreType = cell.dataset.score;
  const oldScore = students[studentIndex][scoreType];

  const input = document.createElement("input");
  input.type = "number";
  input.min = "0";
  input.max = "50";
  input.step = "1";
  input.value = oldScore;
  input.className = "form-control form-control-sm score-input";
  input.setAttribute("aria-label", `New ${scoreType} score`);

  cell.textContent = "";
  cell.appendChild(input);
  input.focus();
  input.select();

  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      saveScore(studentIndex, scoreType, input.value);
    } else if (event.key === "Escape") {
      cancelEditing(studentIndex, scoreType, oldScore);
    }
  });
}

// Save only valid scores (0 to 50).
function saveScore(studentIndex, scoreType, value) {
  const newScore = Number(value);

  if (value.trim() === "" || !Number.isInteger(newScore) || newScore < 0 || newScore > 50) {
    message.textContent = "Invalid score. Please enter a whole number from 0 to 50.";
    message.className = "small mt-2 text-danger";
    const input = document.querySelector(".score-input");
    if (input) {
      input.focus();
      input.select();
    }
    return;
  }

  students[studentIndex][scoreType] = newScore;
  message.textContent = "Score updated successfully.";
  message.className = "small mt-2 text-success";
  displayStudents();
}

// Restore the original score when the user presses Escape.
function cancelEditing(studentIndex, scoreType, oldScore) {
  students[studentIndex][scoreType] = oldScore;
  message.textContent = "Editing cancelled.";
  message.className = "small mt-2 text-secondary";
  displayStudents();
}

displayStudents();
