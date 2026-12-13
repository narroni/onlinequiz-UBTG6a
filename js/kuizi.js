const params = new URLSearchParams(window.location.search);
const quizCode = params.get("quiz");

const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const quizTitle = document.getElementById("quizTitle");
const questionNumber = document.getElementById("questionNumber");
const progress = document.getElementById("progress");
const questionText = document.getElementById("question");
const optionsBox = document.getElementById("options");
const quizError = document.getElementById("quizError");
const scoreText = document.getElementById("score");
const nextButton = document.getElementById("nextButton");
const nextText = document.getElementById("nextText");
const resultTitle = document.getElementById("result");
const resultMessage = document.getElementById("resultMessage");
const playAgain = document.getElementById("playAgain");

let currentQuiz;
let currentIndex = 0;
let score = 0;
let answered = false;

function startQuiz() {
  currentIndex = 0;
  score = 0;
  quizTitle.textContent = currentQuiz.title;
  quizBox.classList.remove("hidden");
  resultBox.classList.add("hidden");
  showQuestion();
}

function showQuestion() {
  const total = currentQuiz.questions.length;
  const question = currentQuiz.questions[currentIndex];

  answered = false;
  quizError.textContent = "";
  questionNumber.textContent = "Pyetja " + (currentIndex + 1) + " / " + total;
  scoreText.textContent = "Piket: " + score;
  progress.style.width = ((currentIndex + 1) / total) * 100 + "%";
  questionText.textContent = question.question;
  optionsBox.textContent = "";

  for (let i = 0; i < question.options.length; i++) {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = question.options[i];
    button.addEventListener("click", function () {
      chooseOption(i);
    });
    optionsBox.appendChild(button);
  }

  if (currentIndex === total - 1) {
    nextText.textContent = "Perfundo";
  } else {
    nextText.textContent = "Tjetra";
  }
}

function chooseOption(number) {
  if (answered) {
    return;
  }
  answered = true;
  quizError.textContent = "";

  const correct = currentQuiz.questions[currentIndex].correct;
  const buttons = optionsBox.querySelectorAll(".option");

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
  }

  buttons[correct].classList.add("correct");

  if (number === correct) {
    score++;
  } else {
    buttons[number].classList.add("wrong");
  }

  scoreText.textContent = "Piket: " + score;
}

function saveResult() {
  const saved = localStorage.getItem("results");
  let results = [];
  if (saved !== null) {
    results = JSON.parse(saved);
  }

  let found = false;
  for (let i = 0; i < results.length; i++) {
    if (results[i].email === activeUser.email && results[i].quiz === quizCode) {
      found = true;
      if (score > results[i].score) {
        results[i].score = score;
      }
    }
  }

  if (!found) {
    results.push({
      name: activeUser.name,
      email: activeUser.email,
      quiz: quizCode,
      score: score
    });
  }

  localStorage.setItem("results", JSON.stringify(results));
}

function finishQuiz() {
  const total = currentQuiz.questions.length;

  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  resultTitle.textContent = score + " / " + total + " pike";

  if (score >= 8) {
    resultMessage.textContent = "Bravo! Rezultat shume i mire.";
  } else if (score >= 5) {
    resultMessage.textContent = "Mire! Provo perseri per rezultat me te mire.";
  } else {
    resultMessage.textContent = "Provo perseri, do te shkosh me mire.";
  }

  saveResult();
}

nextButton.addEventListener("click", function () {
  if (!answered) {
    quizError.textContent = "Zgjidh nje pergjigje fillimisht";
    return;
  }

  if (currentIndex === currentQuiz.questions.length - 1) {
    finishQuiz();
  } else {
    currentIndex++;
    showQuestion();
  }
});

playAgain.addEventListener("click", startQuiz);

if (quizCode === "html" || quizCode === "java") {
  currentQuiz = questions[quizCode];
  startQuiz();
} else {
  window.location.href = "kuizet.html";
}
