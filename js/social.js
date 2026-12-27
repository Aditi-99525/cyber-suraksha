
// CYBER SURAKSHA - SOCIAL MEDIA SAFETY QUIZ

const checkButton = document.getElementById("check-social");
const resultElement = document.getElementById("social-result");

if (checkButton && resultElement) {

    checkButton.addEventListener("click", function () {

        const selectedAnswer = document.querySelector(
            'input[name="social-answer"]:checked'
        );

        if (!selectedAnswer) {

            resultElement.textContent =
                "Please select an answer first.";

            resultElement.style.color = "orange";
            return;
        }

        if (selectedAnswer.value === "c") {

            resultElement.textContent =
                "Correct! Always verify an urgent money request through a trusted channel before taking action.";

            resultElement.style.color = "green";

            if (typeof completeLesson === "function") {
                completeLesson("social");
            }

        } else {

            resultElement.textContent =
                "Incorrect. Never send money or share financial details without verifying the person's identity. The correct answer is option C.";

            resultElement.style.color = "red";

        }

    });

}
