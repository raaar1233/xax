/*
    Color Path
    levelselect.js
*/

const levelSelectButton =
    document.getElementById("level-select");

const levelSelectMenu =
    document.getElementById("level-select-menu");

const levelList =
    document.getElementById("level-list");

const closeLevelSelectButton =
    document.getElementById("close-level-select");


/*
    Build the level list.
*/
function buildLevelSelect() {

    levelList.innerHTML = "";

    LEVELS.forEach((level, index) => {

        const button = document.createElement("div");

        button.className = "level-button";

        // Current level
        if (index === currentLevel) {

            button.textContent = `▶ ${level.name}`;
            button.classList.add("current");

        }
        // Finished levels
        else if (index < unlockedLevel) {

            button.textContent = `✓ ${level.name} (Finished)`;
            button.classList.add("finished");

        }
        // Current unlocked level
        else if (index === unlockedLevel) {

            button.textContent = level.name;

        }
        // Locked levels
        else {

            button.textContent = `${level.name} 🔒`;
            button.classList.add("locked");

        }

        if (index <= unlockedLevel) {

            button.addEventListener("click", () => {

                clearAllPaths();

                loadLevel(index);

                levelSelectMenu.classList.add("hidden");

            });

        }

        levelList.appendChild(button);

    });

}


/*
    Open menu.
*/
levelSelectButton.addEventListener("click", () => {

    buildLevelSelect();

    levelSelectMenu.classList.remove("hidden");

});


/*
    Close menu.
*/
closeLevelSelectButton.addEventListener("click", () => {

    levelSelectMenu.classList.add("hidden");

});


/*
    Close when clicking outside the box.
*/
levelSelectMenu.addEventListener("click", (event) => {

    if (event.target === levelSelectMenu) {

        levelSelectMenu.classList.add("hidden");

    }

});