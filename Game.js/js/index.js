// Computer move or choice

let computerMove = "";

function computerChoice(){
    const number = [1,2,3];
    const numberSize = number.length;
    let pickedNumber = number[Math.floor(Math.random()*numberSize)];
    
    // console.log(computerMove);
    
    if(pickedNumber === 1){
        computerMove = "rock";
    }else if(pickedNumber === 2){
        computerMove = "paper";
    }else{
        computerMove = "scissors";
    }
    return computerMove;
}
computerChoice();
console.log(computerMove);

// Score update
let playerScore1 = 0;
let playerScore2 = 0;
function scoreUpdate(){
    document.getElementById("player-1-score").textContent = playerScore1;
    document.getElementById("player-2-score").textContent = playerScore2;
}

//Game Score reset
function resetScore(){
    playerScore1 = 0;
    playerScore2 = 0;
    scoreUpdate();
    document.getElementById("msg").textContent = "";
}

//Game logic

function gameOn(playerMove){
    computerMove = computerChoice();
    let result = "";

    if(playerMove === "rock"){
            document.getElementById("player-image").innerHTML = `<center><img src="images/rock-icon.png" alt="" class="image-fluid" width="180" id="player-1"></center>`;  

        if(computerMove === "rock"){
            document.getElementById("player2-image").innerHTML = `<center><img src="images/rock-icon.png" alt="" class="image-fluid" width="180" id="player-2"></center>`;

            result = "Draw";
        }else if(computerMove === "paper"){
            document.getElementById("player2-image").innerHTML = `<center><img src="images/paper-icon.png" alt="" class="image-fluid" width="180" id="player-2"></center>`;
            result = "You Lose";
        }else if(computerMove === "scissors"){
            document.getElementById("player2-image").innerHTML = `<center><img src="images/scissors.png" alt="" class="image-fluid" width="180" id="player-2"></center>`;
            result = "You Win";
        }
    }else if(playerMove === "paper"){
            document.getElementById("player-image").innerHTML = `<center><img src="images/paper-icon.png" alt="" class="image-fluid" width="180" id="player-1"></center>`;  

        if(computerMove === "rock"){
            document.getElementById("player2-image").innerHTML = `<center><img src="images/rock-icon.png" alt="" class="image-fluid" width="180" id="player-2"></center>`;
            result = "You Win";
        }else if(computerMove === "paper"){
            result = "Draw";
        }else if(computerMove === "scissors"){
            document.getElementById("player2-image").innerHTML = `<center><img src="images/scissors.png" alt="" class="image-fluid" width="180" id="player-2"></center>`;

            result = "You Lose";
        }
    }else if(playerMove === "scissors"){
            document.getElementById("player-image").innerHTML = `<center><img src="images/scissors.png" alt="" class="image-fluid" width="180" id="player-1"></center>`;    
        if(computerMove === "rock"){
            document.getElementById("player2-image").innerHTML = `<center><img src="images/rock-icon.png" alt="" class="image-fluid" width="180" id="player-2"></center>`;

            result = "You Lose";
        }else if(computerMove === "paper"){
            document.getElementById("player2-image").innerHTML = `<center><img src="images/paper-icon.png" alt="" class="image-fluid" width="180" id="player-2"></center>`;

            result = "You Win";
        }else if(computerMove === "scissors"){
            document.getElementById("player2-image").innerHTML = `<center><img src="images/scissors.png" alt="" class="image-fluid" width="180" id="player-2"></center>`;

            result = "Draw";
        }
    }
    if(result === "You Win"){
        playerScore1++;
    }else if(result === "You Lose"){
        playerScore2++;
    }
    scoreUpdate();

    document.getElementById("msg").textContent = result;

    return result;
}