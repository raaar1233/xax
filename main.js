/*
    Color Path
    main.js
    Starts the game.
*/

// Wait until the page has loaded
window.addEventListener("load", () => {

    // Make sure at least Level 1 is unlocked
    if (typeof unlockedLevel === "undefined") {
        unlockedLevel = 0;
    }

    // Never allow unlockedLevel past the last level
    if (unlockedLevel >= LEVELS.length) {
        unlockedLevel = LEVELS.length - 1;
    }

    if (unlockedLevel < 0) {
        unlockedLevel = 0;
    }

    // Load the highest unlocked level
    loadLevel(unlockedLevel);

});