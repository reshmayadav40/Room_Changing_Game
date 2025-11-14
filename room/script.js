let currentRoom = 1;
let score = 0;
const totalRooms = 4;

const startBtn = document.getElementById("startBtn");
const submitBtn = document.getElementById("submitBtn");
const playAgainBtn = document.getElementById("playAgain");
const status = document.getElementById("status");
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const scoreDisplay = document.getElementById("scoreDisplay");

let correctAnswer;

// Hide input and submit initially
answer.style.display = "none";
submitBtn.style.display = "none";

function generatePuzzle() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const c = Math.floor(Math.random() * 10) + 1;
  correctAnswer = a * b + c;
  question.textContent = `Room ${currentRoom}: What is ${a} × ${b} + ${c}? 🤔`;
}

startBtn.addEventListener("click", () => {
  startBtn.style.display = "none";
  answer.style.display = "inline";
  submitBtn.style.display = "inline";
  generatePuzzle();
});

submitBtn.addEventListener("click", () => {
  const userAns = parseInt(answer.value);
  if (userAns === correctAnswer) {
    alert("✅ Correct Answer!");
    score += 10;
  } else {
    alert(`❌ Wrong! Correct was ${correctAnswer}`);
  }

  scoreDisplay.textContent = `Score: ${score}`;
  currentRoom++;

  if (currentRoom <= totalRooms) {
    status.textContent = `Room ${currentRoom} of ${totalRooms}`;
    answer.value = "";
    generatePuzzle();
  } else {
    alert("🎉 You escaped all rooms!");
    status.textContent = "All rooms completed!";
    question.textContent = "";
    answer.style.display = "none";
    submitBtn.style.display = "none";
    playAgainBtn.style.display = "inline";
    saveScore();
  }
});

playAgainBtn.addEventListener("click", () => {
  currentRoom = 1;
  score = 0;
  scoreDisplay.textContent = "Score: 0";
  status.textContent = "Room 1 of 4";
  playAgainBtn.style.display = "none";
  startBtn.style.display = "inline";
});

function saveScore() {
  const username = localStorage.getItem("username") || "Guest";
  const previousScore = localStorage.getItem("bestScore") || 0;

  if (score > previousScore) {
    localStorage.setItem("bestScore", score);
  }

  localStorage.setItem("lastPlayer", username);
  localStorage.setItem("lastScore", score);
}
