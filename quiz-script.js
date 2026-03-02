const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const scoreElement = document.getElementById('score');
const progressBar = document.getElementById('progress-bar');

let currentQuestionIndex = 0;
let score = 0;

// Quiz Data: Web Development Theme
const questions = [
    {
        question: "Which HTML tag is used to link an external CSS file?",
        answers: [
            { text: "<script>", correct: false },
            { text: "<css>", correct: false },
            { text: "<link>", correct: true },
            { text: "<style>", correct: false }
        ]
    },
    {
        question: "In the MERN stack, what does the 'M' stand for?",
        answers: [
            { text: "MySQL", correct: false },
            { text: "MongoDB", correct: true },
            { text: "MariaDB", correct: false },
            { text: "Meteor", correct: false }
        ]
    },
    {
        question: "Which method is used to convert a JSON string into a JavaScript object?",
        answers: [
            { text: "JSON.parse()", correct: true },
            { text: "JSON.stringify()", correct: false },
            { text: "JSON.convert()", correct: false },
            { text: "JSON.object()", correct: false }
        ]
    },
    {
        question: "What is the default port for a React development server?",
        answers: [
            { text: "8080", correct: false },
            { text: "5000", correct: false },
            { text: "3000", correct: true },
            { text: "4200", correct: false }
        ]
    }
];

// Start the Quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreElement.innerText = score;
    nextButton.classList.add('hide');
    showQuestion();
}

// Display Question
function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerText = questionNo + ". " + currentQuestion.question;

    // Update Progress Bar
    const progress = (currentQuestionIndex / questions.length) * 100;
    progressBar.style.width = progress + "%";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

// Reset UI for next question
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Handle Answer Selection
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    
    if(isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
        scoreElement.innerText = score;
    } else {
        selectedBtn.classList.add('wrong');
    }

    // Show correct answer for all buttons to educate user
    Array.from(answerButtonsElement.children).forEach(button => {
        if(button.dataset.correct === "true") {
            button.classList.add('correct');
        }
        button.disabled = true; // Disable buttons after selection
    });

    nextButton.classList.remove('hide');
}

// Next Button Handler
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
});

// End Game
function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.classList.remove('hide');
    progressBar.style.width = "100%";
    
    // Reset handler for replay
    nextButton.removeEventListener('click', () => {}); // Clear old listeners roughly
    nextButton.onclick = startQuiz;
}

startQuiz();