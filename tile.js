/*
    Color Path
    tile.js
*/

class Tile {

    constructor(row, col) {

        this.row = row;
        this.col = col;

        // Dot information
        this.isDot = false;
        this.dotColor = null;

        // Path information
        this.pathColor = null;

        // HTML Element
        this.element = document.createElement("div");
        this.element.className = "tile";

        // Easy access from DOM → Tile
        this.element.tile = this;

    }

    /*
        Place a colored starting/ending square.
    */
    setDot(color) {

        this.isDot = true;
        this.dotColor = color;

        const dot = document.createElement("div");

        dot.className = "dot";

        // Make it look like a filled square
        dot.style.width = "100%";
        dot.style.height = "100%";
        dot.style.borderRadius = "6px";
        dot.style.backgroundColor = COLORS[color];
        dot.style.border = "none";

        this.element.appendChild(dot);

    }

    /*
        Color this tile as part of a path.
    */
    setPath(color) {

        // Never paint over a dot
        if (this.isDot)
            return;

        this.pathColor = color;

        this.element.style.backgroundColor = COLORS[color];

    }

    /*
        Remove a path from this tile.
    */
    clearPath() {

        if (this.isDot)
            return;

        this.pathColor = null;

        this.element.style.backgroundColor = "";

    }

    /*
        Returns true if the tile belongs
        to a different color.
    */
    isOccupiedByOther(color) {

        return this.pathColor !== null &&
               this.pathColor !== color;

    }

    /*
        Is this tile adjacent?
    */
    isAdjacent(otherTile) {

        const distance =
            Math.abs(this.row - otherTile.row) +
            Math.abs(this.col - otherTile.col);

        return distance === 1;

    }

    /*
        Reset this tile.
    */
    reset() {

        this.pathColor = null;

        if (!this.isDot) {

            this.element.style.backgroundColor = "";

        }

    }

}