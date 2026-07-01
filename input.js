/*
    Color Path
    input.js
*/

let pointerDown = false;

/*
    Start drawing.
*/
gridElement.addEventListener("pointerdown", (event) => {

    const tileElement = event.target.closest(".tile");

    if (!tileElement)
        return;

    pointerDown = true;

    startPath(tileElement.tile);

    event.preventDefault();

});


/*
    Continue drawing.
*/
gridElement.addEventListener("pointermove", (event) => {

    if (!pointerDown)
        return;

    const tileElement = event.target.closest(".tile");

    if (!tileElement)
        return;

    extendPath(tileElement.tile);

    event.preventDefault();

});


/*
    Finish drawing.
*/
document.addEventListener("pointerup", () => {

    if (!pointerDown)
        return;

    pointerDown = false;

    finishPath();

    checkWin();

});


/*
    Cancel drawing if pointer leaves.
*/
document.addEventListener("pointercancel", () => {

    pointerDown = false;

    finishPath();

});


/*
    Restart button.
*/
document
    .getElementById("restart")
    .addEventListener("click", () => {

        clearAllPaths();

        restartLevel();

});


/*
    Previous Level button.
*/
document
    .getElementById("previous-level")
    .addEventListener("click", () => {

        clearAllPaths();

        previousLevel();

});


/*
    Next Level button.
*/
document
    .getElementById("next-level")
    .addEventListener("click", () => {

        clearAllPaths();

        nextLevel();

});