
// CYBER SURAKSHA - DIGITAL PRIVACY QUIZ

const checkButton = document.getElementById("check-privacy");
const resultElement = document.getElementById("privacy-result");

if (checkButton && resultElement) {

    checkButton.addEventListener("click", function () {

        const selectedAnswer = document.querySelector(
            'input[name="privacy-answer"]:checked'
        );

        if (!selectedAnswer) {

            resultElement.textContent =
                "Please select an answer first.";

            resultElement.style.color = "orange";
            return;
        }

        if (selectedAnswer.value === "c") {

            resultElement.textContent =
                "Correct! Review application permissions and deny access that is unnecessary.";

            resultElement.style.color = "green";

            if (typeof completeLesson === "function") {
                completeLesson("privacy");
            }

        } else {

            resultElement.textContent =
                "Incorrect. The correct answer is to review permissions and deny unnecessary access. Protect your personal information.";

            resultElement.style.color = "red";

        }

    });

}
