
// CYBER SURAKSHA - PASSWORD SECURITY QUIZ

const checkButton = document.getElementById("check-password");
const resultElement = document.getElementById("password-result");

if (checkButton && resultElement) {

    checkButton.addEventListener("click", function () {

        const selectedAnswer = document.querySelector(
            'input[name="password-answer"]:checked'
        );

        // Check whether an answer is selected
        if (!selectedAnswer) {

            resultElement.textContent =
                "Please select an answer first.";

            resultElement.style.color = "orange";
            return;
        }

        // Check the correct answer
        if (selectedAnswer.value === "c") {

            resultElement.textContent =
                "Correct! A long, unique password for each account helps protect your digital identity.";

            resultElement.style.color = "green";

            // Update learning progress
            if (typeof completeLesson === "function") {
                completeLesson("passwords");
            }

        } else {

            resultElement.textContent =
                "Incorrect. The correct answer is: Use a long, unique password for each account. Avoid password reuse.";

            resultElement.style.color = "red";

        }

    });

}
