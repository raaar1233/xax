/*
    Color Path
    path.js
*/

/*
    Drawing State
*/

let isDrawing = false;
let currentColor = null;
let currentPath = [];

/*
    Finished paths.

    Example:

    paths = {
        red: [Tile, Tile, Tile],
        blue: [...]
    }
*/

const paths = {};


/*
    Returns the last tile
    in the current path.
*/
function getLastTile() {

    if (currentPath.length === 0)
        return null;

    return currentPath[currentPath.length - 1];

}


/*
    Is this tile already
    inside the current path?
*/
function pathContains(tile) {

    return currentPath.includes(tile);

}


/*
    Remove every tile after
    the specified tile.

    Used when trimming
    a path.
*/
function trimCurrentPath(tile) {

    const index = currentPath.indexOf(tile);

    if (index === -1)
        return;

    while (currentPath.length - 1 > index) {

        const removed = currentPath.pop();

        if (!removed.isDot) {

            removed.clearPath();

        }

    }

}


/*
    Begin drawing.

    The player must start
    from a colored dot.
*/
function startPath(tile) {

    if (!tile)
        return;

    if (!tile.isDot)
        return;

    isDrawing = true;

    currentColor = tile.dotColor;

    /*
        Remove the previous path
        of this color.
    */

    clearColorPath(currentColor);

    currentPath = [];

    currentPath.push(tile);

}


/*
    Is this tile a valid
    ending dot?
*/
function isMatchingEndDot(tile) {

    return (
        tile.isDot &&
        tile.dotColor === currentColor &&
        tile !== currentPath[0]
    );

}

/*
    Continue drawing.
*/
function extendPath(tile) {

    if (!isDrawing)
        return;

    if (!tile)
        return;

    const last = getLastTile();

    if (!last)
        return;

    /*
        Ignore same tile.
    */
    if (tile === last)
        return;

    /*
        Only allow moving
        one tile at a time.
    */
    if (!tile.isAdjacent(last))
        return;

    /*
        Backtrack one step.

        Example:

        A-B-C

        Move back to B

        becomes

        A-B
    */
    if (
        currentPath.length >= 2 &&
        tile === currentPath[currentPath.length - 2]
    ) {

        const removed = currentPath.pop();

        if (!removed.isDot)
            removed.clearPath();

        return;

    }

    /*
        Trim the current path
        if the player touches
        an earlier tile.

        Example:

        A-B-C-D-E

        Touch C

        becomes

        A-B-C
    */
    if (pathContains(tile)) {

        trimCurrentPath(tile);

        return;

    }

    /*
        Cannot cross another
        color's path.
    */
    if (tile.isOccupiedByOther(currentColor))
        return;

    /*
        Wrong color dot.
    */
    if (
        tile.isDot &&
        tile.dotColor !== currentColor
    ) {

        return;

    }

    /*
        Matching end dot.

        Finish the path.
    */
    if (isMatchingEndDot(tile)) {

        currentPath.push(tile);

        finishPath();

        return;

    }

    /*
        Ignore returning to
        the starting dot.
    */
    if (
        tile.isDot &&
        tile === currentPath[0]
    ) {

        return;

    }

    /*
        Normal tile.
    */

    tile.setPath(currentColor);

    currentPath.push(tile);

}

/*
    Finish drawing.
*/
function finishPath() {

    if (!isDrawing)
        return;

    isDrawing = false;

    if (currentColor) {

        // Save a copy of the completed path
        paths[currentColor] = [...currentPath];

    }

    currentColor = null;
    currentPath = [];

}


/*
    Get a completed path.
*/
function getPath(color) {

    if (!paths[color])
        return [];

    return paths[color];

}


/*
    Has this color been completed?
*/
function isColorCompleted(color) {

    return (
        paths[color] &&
        paths[color].length > 1
    );

}


/*
    Remove one color path.
*/
function clearColorPath(color) {

    const path = paths[color];

    if (!path)
        return;

    for (const tile of path) {

        if (!tile.isDot) {

            tile.clearPath();

        }

    }

    delete paths[color];

}


/*
    Remove every path.
*/
/*
    Remove every path.
*/
function clearAllPaths() {

    // Remove every completed path from the board
    for (const color of Object.keys(paths)) {

        const path = paths[color];

        if (path) {

            for (const tile of path) {

                if (!tile.isDot) {
                    tile.clearPath();
                }

            }

        }

        delete paths[color];

    }

    // Reset drawing state
    isDrawing = false;
    currentColor = null;
    currentPath = [];

}


/*
    Returns every completed path.
*/
function getAllPaths() {

    return paths;

}