const timeQuizData = [
    // SECTION 1: INFORMAL
    { section: "Section 1: Informal Time", type: "multiple", clock: "10:30", options: ["ten thirty", "ten thirteen", "thirty ten"], answer: "ten thirty" },
    { section: "Section 1: Informal Time", type: "multiple", clock: "02:45", options: ["two four-five", "two forty-five", "twelve forty-five"], answer: "two forty-five" },
    { section: "Section 1: Informal Time", type: "multiple", clock: "05:15", options: ["five fifty", "fifteen five", "five fifteen"], answer: "five fifteen" },
    { section: "Section 1: Informal Time", type: "multiple", clock: "08:05", options: ["eight zero five", "eight oh five", "eight five"], answer: "eight oh five" },
    { section: "Section 1: Informal Time", type: "multiple", clock: "11:55", options: ["eleven fifty-five", "eleven fifteen-five", "fifty-five eleven"], answer: "eleven fifty-five" },

    { section: "Section 1: Informal Time", type: "input", text: "It is three forty.", answer: "3:40" },
    { section: "Section 1: Informal Time", type: "input", text: "It is nine twenty-two.", answer: "9:22" },
    { section: "Section 1: Informal Time", type: "input", text: "It is one twelve.", answer: "1:12" },
    { section: "Section 1: Informal Time", type: "input", text: "It is six oh eight.", answer: "6:08" },
    { section: "Section 1: Informal Time", type: "input", text: "It is twelve fifty.", answer: "12:50" },

    // SECTION 2: FORMAL
    { section: "Section 2: Formal Time", type: "multiple", clock: "04:00", options: ["four o'clock", "four past twelve", "twelve to four"], answer: "four o'clock" },
    { section: "Section 2: Formal Time", type: "multiple", clock: "07:15", options: ["fifteen past seven", "a quarter past seven", "a quarter to seven"], answer: "a quarter past seven" },
    { section: "Section 2: Formal Time", type: "multiple", clock: "09:30", options: ["half past nine", "thirty past nine", "half to ten"], answer: "half past nine" },
    { section: "Section 2: Formal Time", type: "multiple", clock: "01:45", options: ["a quarter past one", "a quarter to two", "fifteen to one"], answer: "a quarter to two" },
    { section: "Section 2: Formal Time", type: "multiple", clock: "10:50", options: ["ten past ten", "fifty past ten", "ten to eleven"], answer: "ten to eleven" },

    { section: "Section 2: Formal Time", type: "input", text: "It is twenty past five.", answer: "5:20" },
    { section: "Section 2: Formal Time", type: "input", text: "It is a quarter to eight.", answer: "7:45" },
    { section: "Section 2: Formal Time", type: "input", text: "It is half past eleven.", answer: "11:30" },
    { section: "Section 2: Formal Time", type: "input", text: "It is five to three.", answer: "2:55" },
    { section: "Section 2: Formal Time", type: "input", text: "It is twenty-five past six.", answer: "6:25" }
];

const INPUT_FORMAT_EXAMPLE = "7:15";

const SECTION_LABELS = {
    "Section 1: Informal Time": "Sección 1: Formato Informal",
    "Section 2: Formal Time": "Sección 2: Formato Formal"
};

const TOTAL_QUESTIONS = timeQuizData.length;

const quizContainer = document.getElementById("quiz-container");
const welcomeContainer = document.getElementById("welcome-container");
const resultsContainer = document.getElementById("results-container");
const sectionLabel = document.getElementById("section-label");
const progressLabel = document.getElementById("progress-label");
const progressFill = document.getElementById("progress-fill");
const progressBar = document.querySelector(".quiz__progress-bar");
const questionArea = document.getElementById("question-area");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const scoreText = document.getElementById("score-text");
const scoreMessage = document.getElementById("score-message");
const restartBtn = document.getElementById("restart-btn");
const startBtn = document.getElementById("start-btn");

let currentIndex = 0;
let score = 0;
let answered = false;

function formatItIs(text) {
    const trimmed = text.trim();
    if (trimmed.toLowerCase().startsWith("it is")) {
        return trimmed.endsWith(".") ? trimmed : `${trimmed}.`;
    }
    return `It is ${trimmed}.`;
}

function normalizeTimeInput(input) {
    const cleaned = input.replace(/\s/g, "");
    const match = cleaned.match(/^(\d{1,2}):(\d{2})$/);
    if (!match) return cleaned;

    const hours = parseInt(match[1], 10);
    const minutes = match[2];

    return `${hours}:${minutes}`;
}

function normalizeTextAnswer(text) {
    return text.trim().toLowerCase();
}

function updateProgress() {
    const questionNumber = currentIndex + 1;
    const sectionKey = timeQuizData[currentIndex].section;

    sectionLabel.textContent = SECTION_LABELS[sectionKey] || sectionKey;
    progressLabel.textContent = `Pregunta ${questionNumber} de ${TOTAL_QUESTIONS}`;
    progressFill.style.width = `${((questionNumber - 1) / TOTAL_QUESTIONS) * 100}%`;
    progressBar.setAttribute("aria-valuenow", questionNumber - 1);
}

function hideFeedback() {
    feedbackEl.hidden = true;
    feedbackEl.className = "feedback";
    feedbackEl.textContent = "";
}

function showFeedback(isCorrect, message) {
    feedbackEl.hidden = false;
    feedbackEl.className = `feedback ${isCorrect ? "feedback--correct" : "feedback--incorrect"}`;
    feedbackEl.textContent = message;
}

function renderMultipleQuestion(question) {
    questionArea.innerHTML = `
        <div class="digital-clock">
            <span class="digital-clock__label">What time is it?</span>
            <div class="digital-clock__display">
                <span class="digital-clock__time">${question.clock}</span>
            </div>
        </div>
        <div class="options" role="group" aria-label="Opciones de respuesta">
            ${question.options.map((option) => `
                <button class="option-btn" data-option="${option}" type="button">
                    ${formatItIs(option)}
                </button>
            `).join("")}
        </div>
    `;

    questionArea.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => handleMultipleAnswer(btn, question));
    });
}

function handleMultipleAnswer(btn, question) {
    if (answered) return;

    const selected = btn.dataset.option;
    const isCorrect = normalizeTextAnswer(selected) === normalizeTextAnswer(question.answer);

    answered = true;
    if (isCorrect) score++;

    questionArea.querySelectorAll(".option-btn").forEach((optionBtn) => {
        optionBtn.disabled = true;
        const option = optionBtn.dataset.option;

        if (normalizeTextAnswer(option) === normalizeTextAnswer(question.answer)) {
            optionBtn.classList.add("option-btn--correct");
        } else if (optionBtn === btn && !isCorrect) {
            optionBtn.classList.add("option-btn--incorrect");
        }
    });

    showFeedback(
        isCorrect,
        isCorrect
            ? "¡Correcto! Muy bien hecho."
            : `Incorrecto. La respuesta correcta es "${formatItIs(question.answer)}"`
    );

    revealNextButton();
}

function renderInputQuestion(question) {
    questionArea.innerHTML = `
        <div class="input-question">
            <p class="input-question__prompt">${question.text}</p>
            <p class="input-question__hint">Escribe la hora en formato digital (ejemplo: ${INPUT_FORMAT_EXAMPLE})</p>
            <form class="input-question__form" id="input-form">
                <input
                    type="text"
                    class="input-question__field"
                    id="time-input"
                    placeholder="HH:MM"
                    autocomplete="off"
                    autocapitalize="off"
                    autocorrect="off"
                    spellcheck="false"
                    inputmode="text"
                    aria-label="Escribe la hora en formato HH:MM"
                />
                <button type="submit" class="btn btn--primary" id="submit-answer-btn">Ver respuesta</button>
            </form>
        </div>
    `;

    const form = document.getElementById("input-form");
    const input = document.getElementById("time-input");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        handleInputAnswer(input, question);
    });

    input.focus();
}

function handleInputAnswer(input, question) {
    if (answered) return;

    const userValue = input.value.trim();
    if (!userValue) {
        showFeedback(false, "Por favor, escribe una hora antes de verificar.");
        return;
    }

    const normalizedUser = normalizeTimeInput(userValue);
    const normalizedAnswer = normalizeTimeInput(question.answer);
    const isCorrect = normalizedUser === normalizedAnswer;

    answered = true;
    if (isCorrect) score++;

    input.disabled = true;
    input.classList.add(isCorrect ? "input-question__field--correct" : "input-question__field--incorrect");

    const submitBtn = document.getElementById("submit-answer-btn");
    if (submitBtn) submitBtn.disabled = true;

    showFeedback(
        isCorrect,
        isCorrect
            ? "¡Correcto! Muy bien hecho."
            : `Incorrecto. La respuesta correcta es ${question.answer}.`
    );

    revealNextButton();
}

function revealNextButton() {
    const isLastQuestion = currentIndex === TOTAL_QUESTIONS - 1;
    nextBtn.hidden = false;
    nextBtn.textContent = isLastQuestion ? "Ver resultados" : "Siguiente pregunta";
}

function renderQuestion() {
    answered = false;
    hideFeedback();
    nextBtn.hidden = true;

    const question = timeQuizData[currentIndex];
    updateProgress();

    if (question.type === "multiple") {
        renderMultipleQuestion(question);
    } else {
        renderInputQuestion(question);
    }
}

function showResults() {
    progressFill.style.width = "100%";
    progressBar.setAttribute("aria-valuenow", TOTAL_QUESTIONS);

    quizContainer.hidden = true;
    resultsContainer.hidden = false;

    scoreText.textContent = `¡Acertaste ${score} de ${TOTAL_QUESTIONS}!`;

    const percentage = (score / TOTAL_QUESTIONS) * 100;
    if (percentage === 100) {
        scoreMessage.textContent = "¡Puntuación perfecta! Eres un experto en decir la hora.";
    } else if (percentage >= 80) {
        scoreMessage.textContent = "¡Muy bien! Sigue practicando para lograr una puntuación perfecta.";
    } else if (percentage >= 60) {
        scoreMessage.textContent = "¡Buen esfuerzo! Repasa el formato informal y formal.";
    } else {
        scoreMessage.textContent = "Sigue estudiando — ¡la práctica hace al maestro!";
    }
}

function startQuiz() {
    welcomeContainer.hidden = true;
    quizContainer.hidden = false;
    resultsContainer.hidden = true;
    renderQuestion();
}

function restartQuiz() {
    currentIndex = 0;
    score = 0;
    answered = false;

    resultsContainer.hidden = true;
    quizContainer.hidden = false;

    hideFeedback();
    nextBtn.hidden = true;
    progressFill.style.width = "0%";

    renderQuestion();
}

function advanceQuestion() {
    if (currentIndex < TOTAL_QUESTIONS - 1) {
        currentIndex++;
        renderQuestion();
    } else {
        showResults();
    }
}

nextBtn.addEventListener("click", advanceQuestion);
restartBtn.addEventListener("click", restartQuiz);
startBtn.addEventListener("click", startQuiz);

welcomeContainer.hidden = false;
quizContainer.hidden = true;
resultsContainer.hidden = true;
