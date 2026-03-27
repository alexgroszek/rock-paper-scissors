//  Input that gets sent to function
 let humanSelection;
 let computerSelection;
//  Score
let humanScore = 0;
let computerScore = 0;
//  Get user input function
 function getHumanChoice () {
    humanSelection = prompt ("Rock, paper or scissors?");
    humanSelection = humanSelection.charAt(0).toUpperCase() + humanSelection.slice(1);
    // console.log (humanSelection);
}
// Get computer input function
function getComputerChoice () {
    computerSelection = Math.floor(Math.random() * 3);
    switch (computerSelection) {
        case 0:
            computerSelection = "Rock";
            break;
        case 1:
            computerSelection = "Paper";
            break;
        case 2:
            computerSelection = "Scissors";
            break;
    }
    // console.log (computerSelection);
}
// Single round logic
function playRound () {
    getHumanChoice();
    console.log (humanSelection);
    getComputerChoice ();
    console.log (computerSelection);
    if (humanSelection === computerSelection) {
        console.log ("It's a tie. The score is: " + humanScore + " - " + computerScore);
    } else if (humanSelection === "Rock" && computerSelection === "Scissors") {
        ++humanScore;
        console.log ("You win! The score is: " + humanScore + " - " + computerScore);
    } else if (humanSelection === "Rock" && computerSelection === "Paper") {
        ++computerScore;
        console.log ("You lose! The score is: " + humanScore + " - " + computerScore);
    } else if (humanSelection === "Paper" && computerSelection === "Rock") {
        ++humanScore;
        console.log ("You win! The score is: " + humanScore + " - " + computerScore);
    } else if (humanSelection === "Paper" && computerSelection === "Scissors") {
        ++computerScore;
        console.log ("You lose! The score is: " + humanScore + " - " + computerScore);
    } else if (humanSelection === "Sissors" && computerSelection === "Paper") {
        ++humanScore;
        console.log ("You win! The score is: " + humanScore + " - " + computerScore);
    } else if (humanSelection === "Scissors" && computerSelection === "Rock") {
        ++computerScore;
        console.log ("You lose! The score is: " + humanScore + " - " + computerScore);
    }
}
// Entire game logic
function playGame () {
    playRound ();
    playRound ();
    playRound ();
    playRound ();
    playRound ();
    if (humanScore === computerScore) {
        console.log ("Wow! It's a tie!");
    } else if (humanScore > computerScore) {
        console.log ("Congratulations! You won!")
    } else if (humanScore < computerScore) {
        console.log ("You lost. Better luck next time!");
    }
}

playGame ();