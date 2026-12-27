
// CYBER SURAKSHA - PAYMENT SAFETY QUIZ

const checkButton = document.getElementById("check-payment");
const resultElement = document.getElementById("payment-result");

if (checkButton && resultElement) {

    checkButton.addEventListener("click", function () {

        const selectedAnswer = document.querySelector(
            'input[name="payment-answer"]:checked'
        );

        if (!selectedAnswer) {

            resultElement.textContent =
                "Please select an answer first.";

            resultElement.style.color = "orange";
            return;
        }

        if (selectedAnswer.value === "c") {

            resultElement.textContent =
                "Correct! Never enter your UPI PIN to receive money. Verify unexpected payment requests before proceeding.";

            resultElement.style.color = "green";

            if (typeof completeLesson === "function") {
                completeLesson("payments");
            }

        } else {

            resultElement.textContent =
                "Incorrect. Never scan suspicious QR codes or share your UPI PIN or OTP. The correct answer is option C.";

            resultElement.style.color = "red";

        }

    });

}
