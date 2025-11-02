const choices = ["rock","paper","scissors"];
const playerDis = document.getElementById("playerDisplay");
const compDis = document.getElementById("computerDisplay");
const resDis = document.getElementById("resultDisplay");
const playerScoreDis = document.getElementById("playerScoreDis");
const compScoreDis = document.getElementById("computerScoreDis");
let playerScore = 0;
let compScore = 0;

function playGame(playerChoice){
    const compChoice = choices[Math.floor(Math.random()*3)];
    let res = "";

    if(playerChoice === compChoice){
        res = "It's  a Tie";
    }
    else{
        switch (playerChoice) {
            case "rock":
                res = (compChoice === "scissors") ? "You Win!" : "You Lose!";
            break;
            case "scissors":
                res = (compChoice === "paper") ? "You Win!" : "You Lose!";
            break;
            case "paper":
                res = (compChoice === "rock") ? "You Win!" : "You Lose!";
            break;
        }
    }
    playerDis.textContent = `PLAYER : ${playerChoice}`;
    compDis.textContent =  `COMPUTER : ${compChoice}`;
    resDis.textContent = res;
    resDis.classList.remove("greenText","redText");
    switch(res){
        case "You Win!":
            resDis.classList.add("greenText");
            playerScore++;
            playerScoreDis.textContent =  playerScore;
        break;
        case "You Lose!":
            resDis.classList.add("redText");
            compScore++;
            compScoreDis.textContent = compScore;
        break;
    }
}