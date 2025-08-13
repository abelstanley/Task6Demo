// Quiz Questions
let quizQuestions = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Paris", "Madrid", "Rome"],
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        answer: "Mars"
    },
    {
        question: "Who wrote 'Hamlet'?",
        options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
        answer: "William Shakespeare"
    },
    {
        question: "What is the largest ocean in the world?",
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
        answer: "Pacific Ocean"
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"],
        answer: "Carbon Dioxide"
    }
];

// Shuffle array using Fisher-Yates
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Shuffle questions once per game
shuffleArray(quizQuestions);

let currentQuestionIndex = 0;
let score = 0;

// DOM elements
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedback = document.getElementById("feedback");
const scoreDisplay = document.getElementById("score");
const nextBtn = document.getElementById("next-btn");

// Load question
function loadQuestion() {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    optionsContainer.innerHTML = "";
    feedback.textContent = "";
    nextBtn.disabled = true;

    // Shuffle options before displaying
    let shuffledOptions = [...currentQuestion.options];
    shuffleArray(shuffledOptions);

    shuffledOptions.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.addEventListener("click", () => selectAnswer(option));
        optionsContainer.appendChild(button);
    });
}

// Handle answer selection
function selectAnswer(selectedOption) {
    const correctAnswer = quizQuestions[currentQuestionIndex].answer;

    if (selectedOption === correctAnswer) {
        feedback.textContent = "✅ Correct!";
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
    } else {
        feedback.textContent = `❌ Wrong! Correct answer: ${correctAnswer}`;
    }

    // Disable all buttons
    optionsContainer.querySelectorAll("button").forEach(btn => btn.disabled = true);

    nextBtn.disabled = false;
}

// Move to next question or end game
nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
    } else {
        showFinalScore();
    }
});

// Show final score
function showFinalScore() {
    questionText.textContent = "Quiz Completed!";
    optionsContainer.innerHTML = "";
    feedback.textContent = `Your final score is ${score} out of ${quizQuestions.length}`;
    nextBtn.style.display = "none";
}

// Start game
loadQuestion();
