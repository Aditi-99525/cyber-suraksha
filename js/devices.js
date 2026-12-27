
// CYBER SURAKSHA - DEVICE SECURITY QUIZ

const checkButton = document.getElementById("check-device");
const resultElement = document.getElementById("device-result");

if (checkButton && resultElement) {

    checkButton.addEventListener("click", function () {

        const selectedAnswer = document.querySelector(
            'input[name="device-answer"]:checked'
        );

        if (!selectedAnswer) {

            resultElement.textContent =
                "Please select an answer first.";

            resultElement.style.color = "orange";
            return;
        }

        if (selectedAnswer.value === "c") {

            resultElement.textContent =
                "Correct! Always verify and install security updates through official device settings.";

            resultElement.style.color = "green";

            if (typeof completeLesson === "function") {
                completeLesson("devices");
            }

        } else {

            resultElement.textContent =
                "Incorrect. The correct answer is to verify and install the update through official device settings.";

            resultElement.style.color = "red";

        }

    });

}
