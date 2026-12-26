
// CYBER SURAKSHA - 3 QUESTION QUIZ

const questions = [
    {
        question: "What should you do if you receive a suspicious email asking for your password?",
        options: [
            "Reply with your password",
            "Click the link immediately",
            "Verify the sender and report the email",
            "Forward it to everyone"
        ],
        answer: 2,
        explanation: "Legitimate organisations should not ask you to share your password through suspicious emails. Verify the sender through an official channel."
    },
    {
        question: "Which of these is a strong password practice?",
        options: [
            "Use your name and birth year",
            "Use the same password everywhere",
            "Use a long, unique password",
            "Share your password with friends"
        ],
        answer: 2,
        explanation: "A long, unique password helps protect your accounts. Avoid reusing passwords across different websites."
    },
    {
        question: "What should you do before clicking an unfamiliar link?",
        options: [
            "Click immediately",
            "Check the link and verify its source",
            "Share it with everyone",
            "Enter your personal details"
        ],
        answer: 1,
        explanation: "Check the link carefully and verify its source. Suspicious links may lead to phishing websites."
    }
];

let currentQuestion = 0;
let score = 0;
let isAnswered = false;

const questionElement = document.getElementById("quiz-question");
const optionsContainer = document.getElementById("quiz-options");
const submitButton = document.getElementById("submit-answer");
const resultElement = document.getElementById("quiz-result");
const progressBar = document.getElementById("quiz-progress");

function showQuestion() {
    isAnswered = false;

    const progress = (currentQuestion / questions.length) * 100;
    progressBar.style.width = progress + "%";

    const current = questions[currentQuestion];

    questionElement.textContent =
        `Question ${currentQuestion + 1}/${questions.length}: ${current.question}`;

    optionsContainer.innerHTML = "";

    current.options.forEach((option, index) => {
        const label = document.createElement("label");
        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "quiz-answer";
        radio.value = index;

        label.appendChild(radio);
        label.append(" " + option);

        const line = document.createElement("p");
        line.appendChild(label);
        optionsContainer.appendChild(line);
    });

    resultElement.textContent = "";
    submitButton.textContent = "Submit Answer";
}

submitButton.addEventListener("click", function () {

    // Restart quiz after completion
    if (currentQuestion >= questions.length) {
        currentQuestion = 0;
        score = 0;
        showQuestion();
        return;
    }

    if (isAnswered) {
        return;
    }

    const selected = document.querySelector(
        'input[name="quiz-answer"]:checked'
    );

    if (!selected) {
        resultElement.textContent = "Please select an answer first.";
        resultElement.style.color = "orange";
        return;
    }

    isAnswered = true;

    const current = questions[currentQuestion];
    const correctAnswer = current.answer;

    if (Number(selected.value) === correctAnswer) {
        score++;

        resultElement.textContent =
            "Correct! " + current.explanation;

        resultElement.style.color = "green";

    } else {
        resultElement.textContent =
            "Incorrect. Correct answer: " +
            current.options[correctAnswer] +
            ". " + current.explanation;

        resultElement.style.color = "red";
    }

    // Wait before showing the next question
    setTimeout(function () {

        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();

        } else {
            questionElement.textContent = "Quiz Completed!";
            const percentage = (score / questions.length) * 100;

let performanceMessage = "";

if (score === 3) {
    performanceMessage = "Excellent! You have strong cyber safety awareness.";
} else if (score === 2) {
    performanceMessage = "Good work! Keep improving your cyber safety knowledge.";
} else {
    performanceMessage = "Keep learning! Practice cyber safety every day.";
}

            progressBar.style.width = "100%";
            optionsContainer.innerHTML = "";

            resultElement.textContent =
                `Your final score: ${score}/3`;

            resultElement.style.color = "green";
            submitButton.textContent = "Restart Quiz";
        }

    }, 3000);
});

showQuestion();
