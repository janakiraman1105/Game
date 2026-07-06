const guessForm = document.getElementById("guess-form");
const guessInput = document.getElementById("guess-input");
const feedback = document.getElementById("feedback");
const attempts = document.getElementById("attempts");
const restartButton = document.getElementById("restart-btn");

let targetNumber = getRandomNumber();
let attemptCount = 0;

function getRandomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

function updateFeedback(message, isSuccess = false) {
  feedback.textContent = message;
  feedback.style.color = isSuccess ? "#86efac" : "#f8fafc";
}

function resetGame() {
  targetNumber = getRandomNumber();
  attemptCount = 0;
  guessInput.value = "";
  guessInput.disabled = false;
  guessForm.querySelector("button").disabled = false;
  updateFeedback("Start guessing to get your first hint.");
  attempts.textContent = "Attempts: 0";
  guessInput.focus();
}

guessForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const userGuess = Number.parseInt(guessInput.value, 10);

  if (Number.isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
    updateFeedback("Please enter a whole number between 1 and 100.");
    return;
  }

  attemptCount += 1;
  attempts.textContent = `Attempts: ${attemptCount}`;

  if (userGuess === targetNumber) {
    updateFeedback(`Correct! ${targetNumber} was the right number.`, true);
    guessInput.disabled = true;
    guessForm.querySelector("button").disabled = true;
    return;
  }

  if (userGuess < targetNumber) {
    updateFeedback("Too low. Try a higher number.");
  } else {
    updateFeedback("Too high. Try a lower number.");
  }
});

restartButton.addEventListener("click", resetGame);

resetGame();
