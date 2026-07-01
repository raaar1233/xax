/*
    Color Path
    save.js
*/

const SAVE_KEY = "color-path-save";

/*
    Load save data.
*/
function loadSave() {

    const data = localStorage.getItem(SAVE_KEY);

    if (!data) {

        return {
            unlockedLevel: 0,
            currentLevel: 0
        };

    }

    try {

        const save = JSON.parse(data);

        return {
            unlockedLevel: save.unlockedLevel ?? 0,
            currentLevel: save.currentLevel ?? 0
        };

    } catch {

        return {
            unlockedLevel: 0,
            currentLevel: 0
        };

    }

}


/*
    Save progress.
*/
function saveProgress() {

    localStorage.setItem(
        SAVE_KEY,
        JSON.stringify({
            unlockedLevel,
            currentLevel
        })
    );

}


/*
    Highest unlocked level.
*/
const saveData = loadSave();

let unlockedLevel = saveData.unlockedLevel;


/*
    Unlock a level.
*/
function unlockLevel(levelIndex) {

    if (levelIndex > unlockedLevel) {

        unlockedLevel = levelIndex;

    }

    saveProgress();

}


/*
    Save current level.
*/
function saveCurrentLevel() {

    saveProgress();

}


/*
    Reset save.
*/
function resetSave() {

    unlockedLevel = 0;
    currentLevel = 0;

    saveProgress();

}