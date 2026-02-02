document.getElementById("calculateBtn").addEventListener("click", function () {
  const subjects = [];
  const subjectNames = [
    "Subject 1",
    "Subject 2",
    "Subject 3",
    "Subject 4",
    "Subject 5",
  ];

  for (let i = 0; i < 5; i++) {
    let mark;
    do {
      mark =
        parseFloat(prompt(`Enter marks for ${subjectNames[i]} (0-100):`)) || 0;
      if (mark < 0 || mark > 100 || isNaN(mark)) {
        alert("Please enter a valid number between 0 and 100.");
      }
    } while (mark < 0 || mark > 100 || isNaN(mark));
    subjects.push(mark);
  }

  const total = subjects.reduce((sum, mark) => sum + mark, 0);
  const average = total / 5;

  let grade;
  if (average >= 90) {
    grade = "A+";
  } else if (average >= 80 && average <= 89) {
    grade = "A";
  } else if (average >= 70 && average <= 79) {
    grade = "B";
  } else if (average >= 60 && average <= 69) {
    grade = "C";
  } else if (average >= 50 && average <= 59) {
    grade = "D";
  } else {
    grade = "F";
  }

  alert(
    `Marks:\n${subjectNames.map((name, i) => `${name}: ${subjects[i]}`).join("\n")}\n\n` +
      `Total Marks: ${total}\nAverage: ${average.toFixed(2)}%\nGrade: ${grade}`,
  );

  const resultDetails = document.querySelector(".result-details");
  resultDetails.innerHTML = `
        <p><strong>Total Marks:</strong> ${total} / 500</p>
        <p><strong>Average:</strong> ${average.toFixed(2)}%</p>
        <p><strong>Grade:</strong> <span class="grade-badge">${grade}</span></p>
    `;
  document.getElementById("result").classList.remove("hidden");

  document.querySelector(".result-card").scrollIntoView({ behavior: "smooth" });
});
