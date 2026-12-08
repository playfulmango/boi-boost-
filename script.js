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