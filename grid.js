/*
    Color Path
    grid.js
*/

let grid = [];
let currentLevel = 0;

const gridElement = document.getElementById("grid");
const levelNameElement = document.getElementById("level-name");

/*
    Load a level.
*/
function loadLevel(levelIndex) {

    if (levelIndex < 0 || levelIndex >= LEVELS.length)
        return;

    currentLevel = levelIndex;

    const level = LEVELS[currentLevel];

    createGrid(level.rows, level.cols);

    placeDots(level.dots);

    updateLevelInfo();

}


/*
    Create an empty board.
*/
function createGrid(rows, cols) {

    grid = [];

    gridElement.innerHTML = "";

    gridElement.style.gridTemplateColumns =
        `repeat(${cols}, 60px)`;

    gridElement.style.gridTemplateRows =
        `repeat(${rows}, 60px)`;

    for (let row = 0; row < rows; row++) {

        const gridRow = [];

        for (let col = 0; col < cols; col++) {

            const tile = new Tile(row, col);

            gridRow.push(tile);

            gridElement.appendChild(tile.element);

        }

        grid.push(gridRow);

    }

}


/*
    Place all dots.
*/
function placeDots(dots) {

    for (const dot of dots) {

        getTile(dot.row, dot.col)
            .setDot(dot.color);

    }

}


/*
    Get one tile.
*/
function getTile(row, col) {

    if (row < 0)
        return null;

    if (col < 0)
        return null;

    if (row >= grid.length)
        return null;

    if (col >= grid[0].length)
        return null;

    return grid[row][col];

}


/*
    Visit every tile.
*/
function forEachTile(callback) {

    for (const row of grid) {

        for (const tile of row) {

            callback(tile);

        }

    }

}


/*
    Current level.
*/
function getCurrentLevel() {

    return LEVELS[currentLevel];

}


/*
    Restart current level.
*/
function restartLevel() {

    loadLevel(currentLevel);

}


/*
    Go to the previous level.
*/
function previousLevel() {

    if (currentLevel <= 0)
        return;

    loadLevel(currentLevel - 1);

}


/*
    Go to the next level.
*/
function nextLevel() {

    if (currentLevel + 1 >= LEVELS.length) {

        alert("🎉 You completed every level!");

        return;

    }

    loadLevel(currentLevel + 1);

}


/*
    Update level title.
*/
function updateLevelInfo() {

    const level = getCurrentLevel();

    levelNameElement.textContent =
        `${level.name} • ${level.rows}×${level.cols}`;

}