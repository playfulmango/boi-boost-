// VARIABLES:
// Connect JavaScript to the screen containers, dropdown, and buttons
const startScreen = document.getElementById("startScreen");
const scenarioScreen = document.getElementById("scenarioScreen");
const consequenceScreen = document.getElementById("consequenceScreen");

const scenarioSelect = document.getElementById("scenarioSelect");
const startBtn = document.getElementById("startBtn");
const niceBtn = document.getElementById("niceBtn");
const meanBtn = document.getElementById("meanBtn");
const restartBtn = document.getElementById("restartBtn");

// Elements that change based on the selected scenario
const scenarioTitle = document.getElementById("scenarioTitle");
const scenarioDesc = document.getElementById("scenarioDesc");
const outcomeTitle = document.getElementById("outcomeTitle");
const outcomeText = document.getElementById("outcomeText");
const lessonText = document.getElementById("lessonText");
const studentMouth = document.getElementById("studentMouth");

// ARRAY OF SCENARIOS:
// Stores 3 realistic school scenarios with choices and outcomes
const scenarios = [
  {
    title: "Lunchtime in the Cafeteria",
    desc: "A new student just transferred to your school and is sitting alone at the edge of the lunch table. Remember: your actions will have consequences.",
    niceChoice: 'Invite them to sit with you and say "You belong here!"',
    meanChoice: 'Ignore them and say "This seat is taken."',
    niceOutcome: "The new student smiles and says: 'Really? Thank you so much! I was really nervous today.' You made a new friend!",
    niceLesson: "Lesson: Doing the right thing and welcoming others builds real friendships and helps everyone feel included.",
    meanOutcome: "The new student looks down, feels rejected, and quietly walks away to sit alone at the back of the cafeteria.",
    meanLesson: "Lesson: Excluding others hurts. Your actions have consequences—small choices can make someone feel invisible."
  },
  {
    title: "Group Project in Science Class",
    desc: "Your teacher asks everyone to form groups of three. You and your friend already paired up, and a quiet classmate stands nearby without a group.",
    niceChoice: 'Wave them over and ask, "Want to join our group?"',
    meanChoice: 'Turn your back and whisper, "Pretend we already have three."',
    niceOutcome: "Your classmate looks relieved and joins in with great ideas for the lab. Your team finishes early and gets along great!",
    niceLesson: "Lesson: Making space for someone in class turns awkward moments into teamwork and belonging.",
    meanOutcome: "Your classmate realizes you are avoiding them and has to awkwardly ask the teacher to assign them somewhere.",
    meanLesson: "Lesson: Leaving people out in class sends the message that they aren't wanted."
  },
  {
    title: "Pickup Game During Gym",
    desc: "You are a team captain picking players for a game in PE. One student who rarely gets picked is waiting nervously on the sidelines.",
    niceChoice: 'Call their name early and say, "Come on, you are on our team!"',
    meanChoice: 'Laugh with your friends and leave them until the very end.',
    niceOutcome: "They light up with confidence, hustle the whole game, and high-five you afterward!",
    niceLesson: "Lesson: Giving everyone a fair chance builds confidence and makes school welcoming for all.",
    meanOutcome: "They spend the whole game standing in the corner afraid to touch the ball or make a mistake.",
    meanLesson: "Lesson: Being picked last or laughed at can make someone dread coming to school."
  }
];

// Tracks which scenario is currently active
let currentScenario = scenarios[0];

// FUNCTION:
// Loads the scenario chosen in the dropdown menu
function startSelectedScenario() {
  // Read the selected option's value ("0", "1", or "2")
  const selectedIndex = Number(scenarioSelect.value);
  currentScenario = scenarios[selectedIndex];

  // Update the Scenario Screen text and buttons
  scenarioTitle.textContent = currentScenario.title;
  scenarioDesc.textContent = currentScenario.desc;
  niceBtn.textContent = currentScenario.niceChoice;
  meanBtn.textContent = currentScenario.meanChoice;

  // Switch from Start Screen to Scenario Screen
  startScreen.classList.add("hidden");
  scenarioScreen.classList.remove("hidden");
}

// FUNCTION:
// Shows the consequence screen and updates the SVG stickman expression
function showConsequence(isNice) {
  scenarioScreen.classList.add("hidden");
  consequenceScreen.classList.remove("hidden");

  if (isNice) {
    outcomeTitle.textContent = "They Feel Like They Belong!";
    outcomeText.textContent = currentScenario.niceOutcome;
    lessonText.textContent = currentScenario.niceLesson;
    // Curve the SVG mouth upward into a smile
    studentMouth.setAttribute("d", "M 233 45 Q 240 54 247 45");
  } else {
    outcomeTitle.textContent = "They Feel Left Out";
    outcomeText.textContent = currentScenario.meanOutcome;
    lessonText.textContent = currentScenario.meanLesson;
    // Curve the SVG mouth downward into a frown
    studentMouth.setAttribute("d", "M 233 50 Q 240 41 247 50");
  }
}

// EVENT LISTENERS:
startBtn.addEventListener("click", startSelectedScenario);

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