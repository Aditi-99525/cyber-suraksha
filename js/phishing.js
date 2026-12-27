
// CYBER SURAKSHA - PHISHING LESSON QUIZ

const checkButton = document.getElementById("check-lesson");
const resultElement = document.getElementById("lesson-result");

if (checkButton && resultElement) {

    checkButton.addEventListener("click", function () {

        const selectedAnswer = document.querySelector(
            'input[name="lesson-answer"]:checked'
        );

        // Check whether an answer is selected
        if (!selectedAnswer) {

            resultElement.textContent =
                "Please select an answer first.";

            resultElement.style.color = "orange";
            return;
        }

        // Check the selected answer
        if (selectedAnswer.value === "c") {

            resultElement.textContent =
                "Correct! Always verify suspicious messages through official channels. Never share your password or OTP.";

            resultElement.style.color = "green";

            // Update learning progress
            if (typeof completeLesson === "function") {
                completeLesson("phishing");
            }

        } else {

            resultElement.textContent =
                "Not quite! The correct answer is: Verify through the bank's official channel and report the message. Never share your password.";

            resultElement.style.color = "red";

        }

    });

}
