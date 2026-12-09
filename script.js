// VARIABLES:
// Connect JavaScript to the screen containers and Start button
const startScreen = document.getElementById("startScreen");
const scenarioScreen = document.getElementById("scenarioScreen");
const startBtn = document.getElementById("startBtn");

// EVENT LISTENER:
// Runs when the player clicks the Start button
startBtn.addEventListener("click", function() {
  // Hide the Start Screen
  startScreen.classList.add("hidden");

  // Show the Scenario Screen
  scenarioScreen.classList.remove("hidden");
});
// VARIABLES:
// Connect JavaScript to the consequence screen, choice buttons, and stickman mouth
const consequenceScreen = document.getElementById("consequenceScreen");
const niceBtn = document.getElementById("niceBtn");
const meanBtn = document.getElementById("meanBtn");
const restartBtn = document.getElementById("restartBtn");

const outcomeTitle = document.getElementById("outcomeTitle");
const outcomeText = document.getElementById("outcomeText");
const lessonText = document.getElementById("lessonText");
const studentMouth = document.getElementById("studentMouth");

// FUNCTION:
// Shows the consequence screen based on whether the player made an inclusive choice
function showConsequence(isNice) {
  // Hide the scenario screen and show the consequence screen
  scenarioScreen.classList.add("hidden");
  consequenceScreen.classList.remove("hidden");

  // CONDITIONALS:
  if (isNice) {
    // Inclusive choice outcome
    outcomeTitle.textContent = "They Feel Like They Belong!";
    outcomeText.textContent = "The new student smiles and says: 'Really? Thank you so much! I was really nervous today.' You made a new friend!";
    lessonText.textContent = "Lesson: Doing the right thing and welcoming others builds real friendships and helps everyone feel included.";
    // Curve the SVG mouth upward into a smile
    studentMouth.setAttribute("d", "M 233 45 Q 240 54 247 45");
  } else {
    // Excluding choice outcome (school-appropriate social consequence)
    outcomeTitle.textContent = "They Feel Left Out";
    outcomeText.textContent = "The new student looks down, feels rejected, and quietly walks away to sit alone at the back of the cafeteria.";
    lessonText.textContent = "Lesson: Excluding others hurts. Your actions have consequences—small choices can make someone feel invisible.";
    // Curve the SVG mouth downward into a frown
    studentMouth.setAttribute("d", "M 233 50 Q 240 41 247 50");
  }
}

// EVENT LISTENERS:
// Run when the player clicks either choice or Play Again
niceBtn.addEventListener("click", function() {
  showConsequence(true);
});

meanBtn.addEventListener("click", function() {
  showConsequence(false);
});

restartBtn.addEventListener("click", function() {
  consequenceScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});