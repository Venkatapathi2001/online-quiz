// Sample Questions
const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Making Links",
      "High Text Markup Language"
    ],
    answer: 1
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: 2
  },
  {
    question: "Which is not a JavaScript Framework?",
    options: ["Python Script", "JQuery", "Django", "NodeJS"],
    answer: 2
  },
  {
    question: "Which is used to connect to a database?",
    options: ["PHP", "HTML", "CSS", "JS"],
    answer: 0
  }
];

let currentIndex = 0;
let score = 0;
let timeLeft = 40;
let timer;
let selectedAnswer = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const timeEl = document.getElementById("time");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

function startQuiz() {
  currentIndex = 0;
  score = 0;
  resultBox.classList.add("hidden");
  document.getElementById("quiz-box").classList.remove("hidden");
  loadQuestion();
  startTimer();
}

function loadQuestion() {
  let current = questions[currentIndex];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";

  current.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(opt, btn);
    optionsEl.appendChild(btn);
  });

  nextBtn.style.display = "none";
  selectedAnswer = null;

  // 🔥 Update progress bar
  updateProgress();
}

function selectAnswer(opt, btn) {
  const buttons = optionsEl.querySelectorAll("button");
  buttons.forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
  selectedAnswer = opt;
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  const buttons = optionsEl.querySelectorAll("button");
  const correctAnswer = questions[currentIndex].options[questions[currentIndex].answer];

  // reveal correctness
  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correctAnswer) {
      btn.classList.add("correct");
    }
    if (btn.classList.contains("selected") && btn.textContent !== correctAnswer) {
      btn.classList.add("wrong");
    }
  });

  // scoring
  if (selectedAnswer === correctAnswer) {
    score++;
  }

  // move to next after short delay
  setTimeout(() => {
    currentIndex++;
    if (currentIndex < questions.length) {
      loadQuestion();
    } else {
      endQuiz();
    }
  }, 1000);
});

function updateProgress() {
  const total = questions.length;
  const current = currentIndex + 1;
  const progressPercent = (current / total) * 100;

  progressBar.style.width = progressPercent + "%";
  progressText.textContent = `Question ${current} of ${total}`;
}

function endQuiz() {
  clearInterval(timer);
  document.getElementById("quiz-box").classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreEl.textContent = `${score} / ${questions.length}`;
}

function startTimer() {
  timeLeft = 30;
  timeEl.textContent = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      endQuiz();
    }
  }, 1000);
}

restartBtn.addEventListener("click", startQuiz);

// Start on load
startQuiz();
