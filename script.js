// DOM Elements
const choiceButtons = document.querySelectorAll('.choice-btn');
const resultText = document.getElementById('result-text');
const playerScoreDisplay = document.getElementById('player-score');
const computerScoreDisplay = document.getElementById('computer-score');
const resetBtn = document.getElementById('reset-btn');

// Game State
let playerScore = 0;
let computerScore = 0;
const choices = ['stone', 'paper', 'scissors'];

// Event Listener for player selections
choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
        const playerChoice = button.getAttribute('data-choice');
        const computerChoice = getComputerChoice();
        playRound(playerChoice, computerChoice);
    });
});

// Generate random selection for computer
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Format names nicely for display
function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

// Core rule validation logic
function playRound(player, computer) {
    if (player === computer) {
        resultText.textContent = `It's a tie! Both chose ${capitalize(player)}.`;
        resultText.style.color = '#6c757d';
        return;
    }

    const playerWins = 
        (player === 'stone' && computer === 'scissors') ||
        (player === 'paper' && computer === 'stone') ||
        (player === 'scissors' && computer === 'paper');

    if (playerWins) {
        playerScore++;
        playerScoreDisplay.textContent = playerScore;
        resultText.textContent = `You win! ${capitalize(player)} beats ${capitalize(computer)}. 🎉`;
        resultText.style.color = '#28a745';
    } else {
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
        resultText.textContent = `Computer wins! ${capitalize(computer)} beats ${capitalize(player)}. 😢`;
        resultText.style.color = '#dc3545';
    }
}

// Reset everything
resetBtn.addEventListener('click', () => {
    playerScore = 0;
    computerScore = 0;
    playerScoreDisplay.textContent = '0';
    computerScoreDisplay.textContent = '0';
    resultText.textContent = 'Choose your move to start!';
    resultText.style.color = '#007bff';
});