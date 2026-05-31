# Stone, Paper, Scissors Game

A classic, interactive **Stone, Paper, Scissors** (Rock, Paper, Scissors) web game built with vanilla web technologies. This project focuses on capturing user input, generating random automated opponent moves, applying game-rule validation logic, and managing real-time score updates.

---

## 🚀 Features
* **Interactive Gameplay:** Play against an automated computer opponent with real-time feedback.
* **Smart Logic Validation:** Instantly calculates round outcomes (Win, Loss, or Tie) based on core game rules.
* **Dynamic Score Tracking:** Keeps a running tally of both Player and Computer scores throughout the session.
* **Visual Status Updates:** Color-coded outcome messages (Green for wins, Red for losses, Grey for ties) to enhance user experience.
* **Instant Score Reset:** A built-in reset function to clear game states and scores back to zero at any time.

---

## 🛠️ Tech Stack
* **HTML5:** For the semantic page structure, layout containers, and action buttons.
* **CSS3:** Designed with clean flexbox layouts, hover states, and smooth transitions for a modern UI.
* **JavaScript (ES6):** Handles choice selection listeners, computer choice randomization (`Math.random`), conditional evaluation logic, and DOM data manipulation.

---

## 🎮 Rules & How to Play
1. Click on any of the three action buttons: **Stone ✊**, **Paper ✋**, or **Scissors ✌️**.
2. The computer will simultaneously make a random choice.
3. The winner of the round is determined by standard rules:
   * **Stone** breaks **Scissors** (Stone wins)
   * **Paper** wraps **Stone** (Paper wins)
   * **Scissors** cuts **Paper** (Scissors wins)
   * Matching choices result in a **Tie**.
4. The scoreboard updates instantly based on who won the round.
5. Click **Reset Scores** to clear the board and start a brand new game session.
