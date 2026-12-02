let introState = document.getElementById("intro-state");
let closedState = document.getElementById("closed-state");
let suitcaseState = document.getElementById("suitcase-state");
let lebanonState = document.getElementById("lebanon-state");
let canadaState = document.getElementById("canada-state");
let belongingState = document.getElementById("belonging-state");

let beginButton = document.getElementById("begin-button");
let suitcaseButton = document.getElementById("suitcase-button");
let lebanonButton = document.getElementById("lebanon-button");
let canadaButton = document.getElementById("canada-button");
let lebanonBackButton = document.getElementById("lebanon-back-button");
let canadaBackButton = document.getElementById("canada-back-button");
let restartButton = document.getElementById("restart-button");

let coffeeMemory = document.getElementById("coffee-memory");
let flagMemory = document.getElementById("flag-memory");
let manousheMemory = document.getElementById("manoushe-memory");
let passportMemory = document.getElementById("passport-memory");
let universityMemory = document.getElementById("university-memory");
let winterMemory = document.getElementById("winter-memory");

let memoryOverlay = document.getElementById("memory-overlay");
let memoryTitle = document.getElementById("memory-title");
let memoryMessage = document.getElementById("memory-message");
let closeMemoryButton = document.getElementById("close-memory");
let progressText = document.getElementById("progress-text");

let memoriesDiscovered = 0;

let coffeeFound = false;
let flagFound = false;
let manousheFound = false;
let passportFound = false;
let universityFound = false;
let winterFound = false;

const routeCanvas = document.getElementById("art");
const routeCtx = routeCanvas.getContext("2d");

const hintCanvas = document.getElementById("suitcase-hint");
const hintCtx = hintCanvas.getContext("2d");

let routeStarted = false;

beginButton.addEventListener("click", showClosedSuitcase);
suitcaseButton.addEventListener("click", showOpenSuitcase);

lebanonButton.addEventListener("click", showLebanon);
canadaButton.addEventListener("click", showCanada);
lebanonBackButton.addEventListener("click", showOpenSuitcase);
canadaBackButton.addEventListener("click", showOpenSuitcase);

coffeeMemory.addEventListener("click", showCoffeeMemory);
flagMemory.addEventListener("click", showFlagMemory);
manousheMemory.addEventListener("click", showManousheMemory);
passportMemory.addEventListener("click", showPassportMemory);
universityMemory.addEventListener("click", showUniversityMemory);
winterMemory.addEventListener("click", showWinterMemory);

closeMemoryButton.addEventListener("click", closeMemory);
restartButton.addEventListener("click", restartExperience);

function hideAllStates() {
    introState.className = "state";
    closedState.className = "state";
    suitcaseState.className = "state";
    lebanonState.className = "state memory-state";
    canadaState.className = "state memory-state";
    belongingState.className = "state";
}

function showClosedSuitcase() {
    hideAllStates();
    closedState.className = "state active";
    requestAnimationFrame(animateSuitcaseHint);
}
function animateSuitcaseHint(timestamp) {
    if (closedState.className === "state active") {
        hintCtx.clearRect(0,0, hintCanvas.width, hintCanvas.height);

        let x = 50 + Math.sin(timestamp * 0.005) *15;

        hintCtx.fillStyle = "#A87848";
        hintCtx.beginPath();
        hintCtx.arc(x, 15, 5, 0, Math.PI * 2);
        hintCtx.fill();

        requestAnimationFrame(animateSuitcaseHint);
    }
}
function showOpenSuitcase() {
    hideAllStates();
    suitcaseState.className = "state active";
}

function showLebanon() {
    hideAllStates();
    lebanonState.className = "state memory-state active";
}

function showCanada() {
    hideAllStates();
    canadaState.className = "state memory-state active";
}

function showCoffeeMemory() {
    memoryTitle.innerHTML = "Hospitality";
    memoryMessage.innerHTML = "Coffee in our culture is never just a drink. It represents a sense of community, family, and the warmth of being welcomed.";

    memoryOverlay.className = "";

    if (coffeeFound === false) {
        coffeeFound = true;
        memoriesDiscovered++;
        coffeeMemory.className = "memory-object discovered";
        updateProgress();
    }
}

function showFlagMemory () {
    memoryTitle.innerHTML = "Where I come From";
    memoryMessage.innerHTML = "The Lebanese flag represents a home that remains part of me, regardless of the distance between us.";

    memoryOverlay.className = "";

    if (flagFound === false) {
        flagFound = true;
        memoriesDiscovered++;
        flagMemory.className = "memory-object discovered";
        updateProgress();
   }
}

function showManousheMemory() {
    memoryTitle.innerHTML = "A Familiar taste";
    memoryMessage.innerHTML = "A Lebanese manoushe carries the comfort of familiar mornings, shared meals, and the tastes that immediately feels like home.";

    memoryOverlay.className ="";
    
    if (manousheFound === false) {
        manousheFound = true;
        memoriesDiscovered++;
        manousheMemory.className = "memory-object discovered";
        updateProgress();
    }
}

function showPassportMemory() {
    memoryTitle.innerHTML = "The Journey";
    memoryMessage.innerHTML = "The passport represents movement between the two countries and the feelings that are carried from both places wherever I travel.";

    memoryOverlay.className = "";

    if (passportFound === false) {
        passportFound = true;
        memoriesDiscovered++;
        passportMemory.className = "memory-object discovered";
        updateProgress();
    }
}

function showUniversityMemory() {
    memoryTitle.innerHTML = "Building My Future";
    memoryMessage.innerHTML = "University became a place where I learned, found my bestfriends, and began building my future in Canada.";

    memoryOverlay.className = "";

    if (universityFound === false) {
        universityFound = true;
        memoriesDiscovered++;
        universityMemory.className = "memory-object discovered";
        updateProgress();
    }
}

function showWinterMemory() {
    memoryTitle.innerHTML = "Learning to Adapt";
    memoryMessage.innerHTML =
        "Canadian winters once felt unfamiliar. Over time, I learned to find warmth and comfort within them.";

    memoryOverlay.className = "";

    if (winterFound === false) {
        winterFound = true;
        memoriesDiscovered++;
        winterMemory.className = "memory-object discovered";
        updateProgress();
    }
}

function updateProgress() {
    progressText.innerHTML =
        "Memories discovered: " + memoriesDiscovered + " of 6";
}

function closeMemory() {
    memoryOverlay.className = "hidden";

    if (memoriesDiscovered === 6) {
        hideAllStates();
        belongingState.className = "state active";
        startRoute();
    }
}

function drawCircle(x, y, radius, color) {
    routeCtx.fillStyle = "#FFD580";
    routeCtx.beginPath();
    routeCtx.arc(x, y, radius, 0, Math.PI * 2);
    routeCtx.fill();
}

function startRoute() {
    if (routeStarted === false) {
        routeStarted = true;
        requestAnimationFrame(animateRoute);
    }
}

function animateRoute(timestamp) {
    if (routeStarted === true) {
        routeCtx.clearRect(0,0, routeCanvas.width, routeCanvas.height);

        let radius = 12 + Math.sin(timestamp * 0.005) * 4;
        drawCircle(300, 185, radius, "#FFD580");

        requestAnimationFrame(animateRoute);
    }
 }


function restartExperience() {
    routeStarted = false;
    routeCtx.clearRect(0, 0, routeCanvas.width, routeCanvas.height);

    memoriesDiscovered = 0;

    coffeeFound = false;
    flagFound = false;
    manousheFound = false;
    passportFound = false;
    universityFound = false;
    winterFound = false;

    coffeeMemory.className = "memory-object";
    flagMemory.className = "memory-object";
    manousheMemory.className = "memory-object";
    passportMemory.className = "memory-object";
    universityMemory.className = "memory-object";
    winterMemory.className = "memory-object";

    updateProgress();
    memoryOverlay.className = "hidden";

    hideAllStates();
    introState.className = "state active";
}

updateProgress();