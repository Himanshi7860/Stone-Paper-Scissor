let usreScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
     //rock , paper, scisscors
}

const drawGame = () => {
     msg.innerText = "Game was Draw. Play again.";
     msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        usreScore++;
        userScorePara.innerText = usreScore;
        console.log("you win!");
        msg.innerText = `You win ! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else {
        compScore++;
        compScorePara.innerText = compScore;
         msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
         msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
     //generate computer choice
     const compChoice = genCompChoice();

      if(userChoice === compChoice) {
        //Draw Game
        drawGame() ;
      } else {
        let userWin = true;
        if(userChoice === "rock"){
            //scissors, paper
            userWin = compChoice === "paper" ? false : true;
        } else if(userChoice === "paper"){
            userChoice = compChoice === "scissors" ? false : true;
      } else {
        //rock , paper
        compChoice === "rock" ? false : true;
      }
      showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id")
        playGame(userChoice)
    });
});

