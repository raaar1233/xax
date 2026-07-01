/*
    Color Path
    win.js
*/

/*
    Checks whether the current level has been solved.
*/
function checkWin() {

    const level = LEVELS[currentLevel];

    // Every color used in this level
    const colors = [...new Set(level.dots.map(dot => dot.color))];

    for (const color of colors) {

        const path = getPath(color);

        // No completed path
        if (!path || path.length < 2)
            return false;

        // Get the two dots of this color
        const dots = level.dots.filter(dot => dot.color === color);

        if (dots.length !== 2)
            return false;

        const start = path[0];
        const end = path[path.length - 1];

        const dot1 = dots[0];
        const dot2 = dots[1];

        const startsAtDot1 =
            start.row === dot1.row &&
            start.col === dot1.col;

        const endsAtDot2 =
            end.row === dot2.row &&
            end.col === dot2.col;

        const startsAtDot2 =
            start.row === dot2.row &&
            start.col === dot2.col;

        const endsAtDot1 =
            end.row === dot1.row &&
            end.col === dot1.col;

        if (!(startsAtDot1 && endsAtDot2) &&
            !(startsAtDot2 && endsAtDot1)) {
            return false;
        }
    }

    unlockLevel(currentLevel + 1);

    setTimeout(() => {

        if (currentLevel === LEVELS.length - 1) {
            alert("🎉 You completed every level!");
        } else {
            alert(`🎉 ${level.name} Complete!`);
            nextLevel();
        }

    }, 100);

    return true;
}