'use strict';

const EXAM_DURATION_SECONDS = 15 * 60;
const PASS_PERCENTAGE = 40;

const questionSets = {
  general: [
    { q: "Which component is known as the brain of a computer?", options: ["RAM", "CPU", "Hard disk", "Monitor"], answer: 1 },
    { q: "Which of the following is an input device?", options: ["Monitor", "Printer", "Keyboard", "Speaker"], answer: 2 },
    { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Transfer Machine Language", "Hyperlinks Text Management Language", "Home Tool Markup Language"], answer: 0 },
    { q: "Which memory is volatile?", options: ["ROM", "Hard disk", "RAM", "DVD"], answer: 2 },
    { q: "Which number system uses only 0 and 1?", options: ["Decimal", "Octal", "Hexadecimal", "Binary"], answer: 3 },
    { q: "What is the full form of URL?", options: ["Uniform Resource Locator", "Universal Record Link", "Unified Reference Language", "Uniform Read Location"], answer: 0 },
    { q: "Which one is an operating system?", options: ["Python", "Linux", "Oracle", "HTML"], answer: 1 },
    { q: "Which protocol is used to browse websites securely?", options: ["FTP", "HTTP", "HTTPS", "SMTP"], answer: 2 },
    { q: "Which data structure follows FIFO?", options: ["Stack", "Queue", "Tree", "Graph"], answer: 1 },
    { q: "What does SQL primarily help us do?", options: ["Edit images", "Manage databases", "Create animations", "Compile programs"], answer: 1 }
  ],
  web: [
    { q: "Which language is used to structure content on a web page?", options: ["CSS", "HTML", "SQL", "Python"], answer: 1 },
    { q: "Which CSS property changes text color?", options: ["font-style", "background", "color", "text-size"], answer: 2 },
    { q: "Which HTML tag creates a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
    { q: "Which symbol is used for an ID selector in CSS?", options: [".", "#", "*", "&"], answer: 1 },
    { q: "Which JavaScript keyword declares a block-scoped variable?", options: ["var only", "let", "define", "dim"], answer: 1 },
    { q: "Which method selects an element by its ID?", options: ["queryAll()", "getElementById()", "getClass()", "selectId()"], answer: 1 },
    { q: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Syntax", "Colorful Sheet System"], answer: 1 },
    { q: "Which HTML attribute provides alternative text for an image?", options: ["title", "src", "alt", "href"], answer: 2 },
    { q: "Which event occurs when a user clicks an element?", options: ["onchange", "onhover", "onclick", "onload"], answer: 2 },
    { q: "Which storage keeps data in the browser after it is closed?", options: ["sessionStorage", "LocalStorage", "Temporary variable", "DOM storage only"], answer: 1 }
  ],
  programming: [
    { q: "Which of these is a valid JavaScript data type?", options: ["integer", "float", "boolean", "character"], answer: 2 },
    { q: "Which loop executes at least once?", options: ["for", "while", "do...while", "foreach"], answer: 2 },
    { q: "What is the result of 10 % 3?", options: ["0", "1", "3", "3.33"], answer: 1 },
    { q: "Which data structure uses LIFO order?", options: ["Queue", "Stack", "Array", "Linked list"], answer: 1 },
    { q: "Which keyword is used to define a function in JavaScript?", options: ["func", "function", "def", "method"], answer: 1 },
    { q: "Which operator checks both value and type equality in JavaScript?", options: ["==", "=", "===", "!="], answer: 2 },
    { q: "What is an array commonly used to store?", options: ["A collection of values", "Only one integer", "Only functions", "Operating system files"], answer: 0 },
    { q: "Which statement handles exceptions in many programming languages?", options: ["if-else", "try-catch", "for-loop", "switch"], answer: 1 },
    { q: "What is the time complexity of accessing an array element by index?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2 },
    { q: "Which concept allows a class to acquire properties of another class?", options: ["Encapsulation", "Inheritance", "Compilation", "Iteration"], answer: 1 }
  ]
};

const subjectNames = {
  general: "General Computer Science",
  web: "Web Development Basics",
  programming: "Programming Fundamentals"
};

const elements = {
  welcome: document.getElementById("welcomeView"),
  instructions: document.getElementById("instructionsView"),
  exam: document.getElementById("examView"),
  result: document.getElementById("resultView"),
  loginForm: document.getElementById("loginForm"),
  studentName: document.getElementById("studentName"),
  rollNumber: document.getElementById("rollNumber"),
  subject: document.getElementById("subjectSelect"),
  loginError: document.getElementById("loginError"),
  instructionSubject: document.getElementById("instructionSubject"),
  instructionCount: document.getElementById("instructionCount"),
  instructionMarks: document.getElementById("instructionMarks"),
  examTitle: document.getElementById("examTitle"),
  candidateLabel: document.getElementById("candidateLabel"),
  timer: document.getElementById("timer"),
  timerCard: document.querySelector(".timer-card"),
  progressFill: document.getElementById("progressFill"),
  progressText: document.getElementById("progressText"),
  questionNumber: document.getElementById("questionNumber"),
  questionText: document.getElementById("questionText"),
  options: document.getElementById("optionsContainer"),
  palette: document.getElementById("questionPalette"),
  answeredCount: document.getElementById("answeredCount"),
  remainingCount: document.getElementById("remainingCount"),
  previous: document.getElementById("previousBtn"),
  next: document.getElementById("nextBtn"),
  submit: document.getElementById("submitExamBtn"),
  modal: document.getElementById("confirmModal"),
  modalMessage: document.getElementById("modalMessage"),
  score: document.getElementById("scoreValue"),
  correct: document.getElementById("correctValue"),
  wrong: document.getElementById("wrongValue"),
  percentage: document.getElementById("percentageValue"),
  resultHeading: document.getElementById("resultHeading"),
  resultCandidate: document.getElementById("resultCandidate"),
  resultStatus: document.getElementById("resultStatus"),
  reviewPanel: document.getElementById("reviewPanel"),
  reviewList: document.getElementById("reviewList"),
  historyList: document.getElementById("historyList")
};

let student = { name: "", roll: "" };
let subjectKey = "general";
let questions = [];
let answers = [];
let currentQuestion = 0;
let remainingSeconds = EXAM_DURATION_SECONDS;
let timerInterval = null;
let examFinished = false;
let lastResult = null;

function showView(view) {
  [elements.welcome, elements.instructions, elements.exam, elements.result].forEach(section => section.classList.add("hidden"));
  view.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startLogin(event) {
  event.preventDefault();
  const name = elements.studentName.value.trim();
  const roll = elements.rollNumber.value.trim();

  if (name.length < 2) {
    elements.loginError.textContent = "Please enter a valid name (at least 2 characters).";
    elements.studentName.focus();
    return;
  }
  if (roll.length < 2) {
    elements.loginError.textContent = "Please enter a valid roll number.";
    elements.rollNumber.focus();
    return;
  }

  student = { name, roll };
  subjectKey = elements.subject.value;
  questions = questionSets[subjectKey].map(question => ({ ...question, options: [...question.options] }));
  elements.instructionSubject.textContent = subjectNames[subjectKey];
  elements.instructionCount.textContent = String(questions.length);
  elements.instructionMarks.textContent = String(questions.length);
  elements.loginError.textContent = "";
  showView(elements.instructions);
}

function beginExam() {
  answers = new Array(questions.length).fill(null);
  currentQuestion = 0;
  remainingSeconds = EXAM_DURATION_SECONDS;
  examFinished = false;
  elements.examTitle.textContent = subjectNames[subjectKey];
  elements.candidateLabel.textContent = `${student.name} · Roll No: ${student.roll}`;
  showView(elements.exam);
  renderQuestion();
  updateTimer();
  clearInterval(timerInterval);
  timerInterval = window.setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds -= 1;
      updateTimer();
    }
    if (remainingSeconds <= 0) finishExam(true);
  }, 1000);
}

function updateTimer() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  elements.timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  elements.timerCard.classList.toggle("warning", remainingSeconds <= 60);
}

function renderQuestion() {
  const question = questions[currentQuestion];
  elements.questionNumber.textContent = `QUESTION ${String(currentQuestion + 1).padStart(2, "0")}`;
  elements.questionText.textContent = question.q;
  elements.options.replaceChildren();

  question.options.forEach((optionText, optionIndex) => {
    const label = document.createElement("label");
    label.className = `option${answers[currentQuestion] === optionIndex ? " selected" : ""}`;

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = String(optionIndex);
    radio.checked = answers[currentQuestion] === optionIndex;
    radio.addEventListener("change", () => {
      answers[currentQuestion] = optionIndex;
      renderQuestion();
    });

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = String.fromCharCode(65 + optionIndex);
    const text = document.createElement("span");
    text.textContent = optionText;

    label.append(radio, letter, text);
    elements.options.appendChild(label);
  });

  elements.previous.disabled = currentQuestion === 0;
  elements.previous.style.opacity = currentQuestion === 0 ? ".45" : "1";
  elements.next.textContent = currentQuestion === questions.length - 1 ? "Finish questions ✓" : "Next question →";
  elements.progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  elements.progressText.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  renderPalette();
  updateCounts();
}

function renderPalette() {
  elements.palette.replaceChildren();
  questions.forEach((_, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "palette-number";
    if (answers[index] !== null) button.classList.add("answered");
    if (index === currentQuestion) button.classList.add("current");
    button.textContent = String(index + 1);
    button.setAttribute("aria-label", `Go to question ${index + 1}${answers[index] !== null ? ", answered" : ", not answered"}`);
    button.addEventListener("click", () => {
      currentQuestion = index;
      renderQuestion();
    });
    elements.palette.appendChild(button);
  });
}

function updateCounts() {
  const answered = answers.filter(answer => answer !== null).length;
  elements.answeredCount.textContent = String(answered);
  elements.remainingCount.textContent = String(questions.length - answered);
}

function requestSubmit() {
  const unanswered = answers.filter(answer => answer === null).length;
  elements.modalMessage.textContent = unanswered > 0
    ? `You have ${unanswered} unanswered question(s). Do you still want to submit your examination?`
    : "You have answered every question. Are you ready to submit?";
  elements.modal.classList.remove("hidden");
}

function finishExam(autoSubmitted = false) {
  if (examFinished) return;
  examFinished = true;
  clearInterval(timerInterval);
  elements.modal.classList.add("hidden");

  const correct = questions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0);
  const wrong = answers.filter((answer, index) => answer !== null && answer !== questions[index].answer).length;
  const percentage = Math.round((correct / questions.length) * 100);
  const passed = percentage >= PASS_PERCENTAGE;

  lastResult = {
    name: student.name,
    roll: student.roll,
    subject: subjectNames[subjectKey],
    score: correct,
    total: questions.length,
    percentage,
    date: new Date().toLocaleString(),
    passed
  };

  elements.score.textContent = `${correct}/${questions.length}`;
  elements.correct.textContent = String(correct);
  elements.wrong.textContent = String(wrong);
  elements.percentage.textContent = `${percentage}%`;
  elements.resultHeading.textContent = autoSubmitted ? "Time is up!" : "Your result is ready!";
  elements.resultCandidate.textContent = `${student.name} · Roll No: ${student.roll} · ${subjectNames[subjectKey]}`;
  elements.resultStatus.textContent = passed ? "Congratulations! You passed." : "Keep practicing. You can do better!";
  elements.resultStatus.classList.toggle("fail", !passed);

  saveResult(lastResult);
  renderReview();
  renderHistory();
  showView(elements.result);
}

function renderReview() {
  elements.reviewList.replaceChildren();
  questions.forEach((question, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "review-item";
    const title = document.createElement("strong");
    title.textContent = `${index + 1}. ${question.q}`;
    const chosen = document.createElement("div");
    const isCorrect = answers[index] === question.answer;
    chosen.className = isCorrect ? "correct-text" : "wrong-text";
    chosen.textContent = `Your answer: ${answers[index] === null ? "Not answered" : question.options[answers[index]]}`;
    const correct = document.createElement("div");
    correct.className = "correct-text";
    correct.textContent = `Correct answer: ${question.options[question.answer]}`;
    wrapper.append(title, chosen, correct);
    elements.reviewList.appendChild(wrapper);
  });
}

function getHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem("examlyResults") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveResult(result) {
  try {
    const history = getHistory();
    history.unshift(result);
    localStorage.setItem("examlyResults", JSON.stringify(history.slice(0, 10)));
  } catch (error) {
    // The result is still displayed if browser storage is unavailable.
  }
}

function renderHistory() {
  const history = getHistory();
  elements.historyList.replaceChildren();
  if (history.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-history";
    empty.textContent = "No examination history yet.";
    elements.historyList.appendChild(empty);
    return;
  }

  history.forEach(item => {
    const row = document.createElement("div");
    row.className = "history-row";
    const details = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = `${item.subject || "Examination"} · ${item.name || "Student"}`;
    const meta = document.createElement("small");
    meta.textContent = `${item.roll || ""} · ${item.date || ""}`;
    details.append(name, meta);
    const score = document.createElement("span");
    score.className = "history-score";
    score.textContent = `${item.score}/${item.total} (${item.percentage}%)`;
    row.append(details, score);
    elements.historyList.appendChild(row);
  });
}

function resetToHome() {
  clearInterval(timerInterval);
  examFinished = true;
  elements.loginForm.reset();
  elements.loginError.textContent = "";
  elements.reviewPanel.classList.add("hidden");
  showView(elements.welcome);
}

elements.loginForm.addEventListener("submit", startLogin);
document.getElementById("backToLogin").addEventListener("click", () => showView(elements.welcome));
document.getElementById("startExamBtn").addEventListener("click", beginExam);
elements.previous.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion -= 1;
    renderQuestion();
  }
});
elements.next.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  } else {
    requestSubmit();
  }
});
elements.submit.addEventListener("click", requestSubmit);
document.getElementById("cancelSubmit").addEventListener("click", () => elements.modal.classList.add("hidden"));
document.getElementById("confirmSubmit").addEventListener("click", () => finishExam(false));
document.getElementById("newExamBtn").addEventListener("click", resetToHome);
document.getElementById("reviewBtn").addEventListener("click", () => {
  elements.reviewPanel.classList.toggle("hidden");
  document.getElementById("reviewBtn").textContent = elements.reviewPanel.classList.contains("hidden") ? "Review answers" : "Hide review";
});
document.getElementById("clearHistoryBtn").addEventListener("click", () => {
  const confirmed = window.confirm("Clear all saved examination results from this browser?");
  if (!confirmed) return;
  try { localStorage.removeItem("examlyResults"); } catch (error) { /* Ignore unavailable storage. */ }
  renderHistory();
});
document.getElementById("year").textContent = String(new Date().getFullYear());
renderHistory();
