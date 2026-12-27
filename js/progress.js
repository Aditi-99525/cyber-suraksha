
// CYBER SURAKSHA - LEARNING PROGRESS TRACKER

const totalLessons = 6;

// Read completed lessons from browser storage
let completedLessons = JSON.parse(
    localStorage.getItem("completedLessons") || "[]"
);

// Update the progress display
function updateProgress() {

    const completedCount = completedLessons.length;

    const percentage = (completedCount / totalLessons) * 100;

    document.getElementById("completed-count").textContent =
        completedCount;

    document.getElementById("learning-progress-bar").style.width =
        percentage + "%";

    const message = document.getElementById(
        "learning-progress-message"
    );

    if (completedCount === 0) {
        message.textContent = "Start your first cybersecurity lesson!";
    } else if (completedCount === totalLessons) {
        message.textContent = "Excellent! You completed all six lessons!";
    } else {
        message.textContent =
            "Great progress! Keep learning. " +
            (totalLessons - completedCount) +
            " lessons remaining.";
    }
}

// Mark a lesson as completed
function completeLesson(lessonName) {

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
