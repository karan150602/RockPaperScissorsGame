const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");

const compChoice = document.getElementById("comp-choice");
const userChoice = document.getElementById("user-choice");

const userS = document.getElementById("userS");
const compS = document.getElementById("compS");
userS.innerText = "User Score: " + 0;
compS.innerText = "Computer Score: " + 0;

let userScore = 0,
  compScore = 0;
const choiceArr = ["Rock", "Paper", "Scissors"];

rockBtn.addEventListener("click", () => playRound("Rock"));
paperBtn.addEventListener("click", () => playRound("Paper"));
scissorsBtn.addEventListener("click", () => playRound("Scissors"));

function compDraw() {
  const c = choiceArr[Math.floor(Math.random() * choiceArr.length)];
  compChoice.innerText = `Computer Selected: ${c}`;
  return c;
}

function playRound(userSelection) {
  const c = compDraw();
  userChoice.innerText = `User Selected: ${userSelection}`;
  document.getElementById("msg").innerText = selectWinner(c, userSelection);
  updateScore();
}

function updateScore() {
  userS.innerText = "User Score: " + userScore;
  compS.innerText = "Computer Score: " + compScore;
  if (userScore === 5 || compScore === 5) {
    document.getElementById("msg").innerText =
      userScore === 5
        ? "🎉 You are the champion!"
        : "💻 Computer wins the match!";
    userScore = 0;
    compScore = 0;
    setTimeout(updateScore, 1500); // reset after short pause
  }
}

function selectWinner(c, u) {
  if (c === u) {
    return "Draw";
  } else if (c === "Rock" && u === "Paper") {
    userScore++;
    return `🎉 ${u} beats ${c}. You win!`;
  } else if (c === "Paper" && u === "Rock") {
    compScore++;
    return `💻 ${c} beats ${u}. Computer wins!`;
  } else if (c === "Rock" && u === "Scissors") {
    compScore++;
    return `💻 ${c} beats ${u}. Computer wins!`;
  } else if (c === "Scissors" && u === "Rock") {
    userScore++;
    return `🎉 ${u} beats ${c}. You win!`;
  } else if (c === "Scissors" && u === "Paper") {
    compScore++;
    return `💻 ${c} beats ${u}. Computer wins!`;
  } else if (c === "Paper" && u === "Scissors") {
    userScore++;
    return `🎉 ${u} beats ${c}. You win!`;
  }
}
