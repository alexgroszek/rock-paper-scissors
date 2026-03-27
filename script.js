//  Input that gets sent to function
 let humanSelection;
 let computerSelection;
//  Get user input function
 function getHumanChoice () {
    humanSelection = prompt ("Rock, paper or scissors?");
    humanSelection = humanSelection.charAt(0).toUpperCase() + humanSelection.slice(1);
    console.log (humanSelection);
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
    console.log (computerSelection);
}

getHumanChoice();
getComputerChoice();