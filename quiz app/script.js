const questions = [
  {
    q: "2 + 4 = ?",
    options: [4, 5, 6, 7],
    answer: 2
  },
  {
    q: "5 + 3 = ?",
    options: [6, 7, 8, 9],
    answer: 2
  },
  {
    q: "10 - 6 = ?",
    options: [2, 3, 4, 5],
    answer: 2
  },
  {
    q: "3 × 4 = ?",
    options: [7, 10, 12, 14],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

function startQuiz() {
  document.getElementById("home").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  selectedOption = null;

  const q = questions[currentQuestion];
  document.getElementById("question").innerText = q.q;

  document.getElementById("opt0").innerText = q.options[0];
  document.getElementById("opt1").innerText = q.options[1];
  document.getElementById("opt2").innerText = q.options[2];
  document.getElementById("opt3").innerText = q.options[3];

  const radios = document.getElementsByName("option");
  radios.forEach(r => r.checked = false);
}

function selectOption(index) {
  selectedOption = index;
}

function submitAnswer() {
  if (selectedOption === null) {
    alert("Please select an answer");
    return;
  }

  if (selectedOption === questions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");
  document.getElementById("score").innerText =
    "Your score: " + score + " / " + questions.length;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  document.getElementById("result").classList.add("hidden");
  document.getElementById("home").classList.remove("hidden");
}
