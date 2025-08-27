const questions = [
  {
    question: "Where is the Kedarnath Temple located?",
    options: ["Uttarakhand", "Himachal Pradesh", "Jammu & Kashmir", "Sikkim"],
    answer: "Uttarakhand"
  },
  {
    question: "Meenakshi Temple is located in which Indian state?",
    options: ["Kerala", "Karnataka", "Tamil Nadu", "Andhra Pradesh"],
    answer: "Tamil Nadu"
  },
  {
    question: "Which state is famous for Konark Sun Temple?",
    options: ["Bihar", "Odisha", "West Bengal", "Assam"],
    answer: "Odisha"
  },
  {
    question: "Where is Somnath Temple situated?",
    options: ["Maharashtra", "Gujarat", "Rajasthan", "Goa"],
    answer: "Gujarat"
  }
];

let currentQuestion = 0;
let score = 0;
let userName = "";

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

function startQuiz() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !email) {
    alert("Please enter both name and email.");
    return;
  }

  userName = name;

  document.getElementById("user-form").style.display = "none";
  document.getElementById("quiz-section").style.display = "block";
  document.getElementById("welcome-msg").textContent = `Welcome, ${userName}! Let’s begin the quiz.`;

  showQuestion();
}

function showQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  scoreEl.textContent = "";

  q.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option");
    btn.onclick = () => checkAnswer(option);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  const correct = questions[currentQuestion].answer;
  if (selected === correct) {
    score++;
  }

  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

function showScore() {
  questionEl.textContent = "Quiz Completed!";
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";
  scoreEl.innerHTML = `<strong>${userName}, your score:</strong> ${score} / ${questions.length}`;
}

nextBtn.addEventListener("click", () => {
  showQuestion();
  nextBtn.style.display = "none";
});
