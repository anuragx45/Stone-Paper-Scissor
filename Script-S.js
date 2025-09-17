// script.js
const choices = ["stone","paper","scissor"];

const els = {
  playerScore: document.getElementById("player-score"),
  computerScore: document.getElementById("computer-score"),
  playerPick: document.getElementById("player-pick"),
  computerPick: document.getElementById("computer-pick"),
  roundResult: document.getElementById("round-result"),
  choiceButtons: document.querySelectorAll(".choice"),
  resetBtn: document.getElementById("reset"),
  targetScoreSelect: document.getElementById("target-score")
};

let state = {
  player: 0,
  computer: 0,
  target: parseInt(els.targetScoreSelect.value, 10),
  running: true
};

function computerChoice(){
  const idx = Math.floor(Math.random() * choices.length);
  return choices[idx];
}

function decideWinner(player, comp){
  // returns 'win' | 'lose' | 'draw'
  if(player === comp) return "draw";
  if(
    (player === "stone" && comp === "scissor") ||
    (player === "paper" && comp === "stone") ||
    (player === "scissor" && comp === "paper")
  ) return "win";
  return "lose";
}

function updateDisplays(){
  els.playerScore.textContent = state.player;
  els.computerScore.textContent = state.computer;
  els.playerPick.textContent = state.lastPlayerPick ? emoji(state.lastPlayerPick) + " " + capitalize(state.lastPlayerPick) : "—";
  els.computerPick.textContent = state.lastComputerPick ? emoji(state.lastComputerPick) + " " + capitalize(state.lastComputerPick) : "—";
}

function emoji(choice){
  if(choice === "stone") return "✊";
  if(choice === "paper") return "✋";
  return "✌️";
}

function capitalize(s){
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function handleRound(playerChoice){
  if(!state.running) return;
  const comp = computerChoice();
  const result = decideWinner(playerChoice, comp);

  state.lastPlayerPick = playerChoice;
  state.lastComputerPick = comp;

  if(result === "win"){
    state.player += 1;
    els.roundResult.textContent = "You win this round 🎉";
  } else if(result === "lose"){
    state.computer += 1;
    els.roundResult.textContent = "Computer wins this round 🤖";
  } else {
    els.roundResult.textContent = "It's a draw 😐";
  }

  updateDisplays();
  checkGameOver();
}

function checkGameOver(){
  if(state.player >= state.target || state.computer >= state.target){
    state.running = false;
    if(state.player > state.computer){
      els.roundResult.textContent = `You won the game — ${state.player} : ${state.computer} 🏆`;
    } else if(state.computer > state.player){
      els.roundResult.textContent = `Computer won the game — ${state.player} : ${state.computer} 💻`;
    } else {
      els.roundResult.textContent = `Game ended in a tie — ${state.player} : ${state.computer}`;
    }
  }
}

// Attach events
els.choiceButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const choice = btn.dataset.choice;
    // small click animation
    btn.animate([{ transform: "scale(1)" }, { transform: "scale(0.96)" }, { transform: "scale(1)" }], { duration: 140 });
    handleRound(choice);
  });
});

els.resetBtn.addEventListener("click", () => {
  state.player = 0;
  state.computer = 0;
  state.lastPlayerPick = null;
  state.lastComputerPick = null;
  state.target = parseInt(els.targetScoreSelect.value, 10);
  state.running = true;
  els.roundResult.textContent = "Make your move!";
  updateDisplays();
});

els.targetScoreSelect.addEventListener("change", () => {
  state.target = parseInt(els.targetScoreSelect.value, 10);
});

// initial
updateDisplays();
