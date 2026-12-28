
/* =========================================
   CYBER SURAKSHA - LEARNING DASHBOARD
========================================= */

const totalLessons = 6;

const lessonNames = [
    "phishing",
    "passwords",
    "payments",
    "social",
    "devices",
    "privacy"
];

// Load saved lessons safely
let completedLessons = [];

try {
    completedLessons = JSON.parse(
        localStorage.getItem("completedLessons") || "[]"
    );

    if (!Array.isArray(completedLessons)) {
        completedLessons = [];
    }
} catch (error) {
    completedLessons = [];
}

// Count completed lessons
function getCompletedCount() {
    return lessonNames.filter(
        lesson => completedLessons.includes(lesson)
    ).length;
}

// Update dashboard
function updateProgress() {

    const completedCount = getCompletedCount();

    const remainingCount = totalLessons - completedCount;

    const percentage = Math.round(
        (completedCount / totalLessons) * 100
    );

    // Completed lesson count
    const countElement = document.getElementById("completed-count");

    if (countElement) {
        countElement.textContent = completedCount;
    }

    // Progress bar
    const progressBar = document.getElementById(
        "learning-progress-bar"
    );

    if (progressBar) {
        progressBar.style.width = percentage + "%";
    }

    // Progress message
    const message = document.getElementById(
        "learning-progress-message"
    );

    if (message) {

        if (completedCount === 0) {
            message.textContent =
                "Start your first cybersecurity lesson!";

        } else if (completedCount === totalLessons) {
            message.textContent =
                "Excellent! You completed all six lessons!";

        } else {
            message.textContent =
                "Great progress! " +
                remainingCount +
                " lessons remaining. Keep learning!";
        }
    }

    // Dashboard statistics
    const totalElement = document.getElementById(
        "total-lessons"
    );

    const remainingElement = document.getElementById(
        "remaining-lessons"
    );

    const percentageElement = document.getElementById(
        "completion-percentage"
    );

    if (totalElement) {
        totalElement.textContent = totalLessons;
    }

    if (remainingElement) {
        remainingElement.textContent = remainingCount;
    }

    if (percentageElement) {
        percentageElement.textContent = percentage + "%";
    }
}

// Complete a lesson
function completeLesson(lessonName) {

    // Only accept valid lesson names
    if (!lessonNames.includes(lessonName)) {
        console.warn("Unknown lesson:", lessonName);
        return;
    }

    if (!completedLessons.includes(lessonName)) {

        completedLessons.push(lessonName);

        localStorage.setItem(
            "completedLessons",
            JSON.stringify(completedLessons)
        );
    }

    updateProgress();
}

// Display saved progress
updateProgress();
