/*
    Color Path
    levels.js
*/

const LEVELS = [

    // ---------------- Level 1 ----------------
    {
        id: 1,
        name: "Level 1",
        difficulty: "Easy",

        rows: 5,
        cols: 5,

        dots: [
            // Red
            { row: 0, col: 0, color: "red" },
            { row: 4, col: 0, color: "red" },

            // Blue
            { row: 0, col: 4, color: "blue" },
            { row: 4, col: 4, color: "blue" },

            // Green
            { row: 1, col: 3, color: "green" },
            { row: 3, col: 1, color: "green" }
        ]
    },

    // ---------------- Level 2 ----------------
    {
        id: 2,
        name: "Level 2",
        difficulty: "Easy",

        rows: 5,
        cols: 5,

        dots: [
            // Red
            { row: 0, col: 0, color: "red" },
            { row: 4, col: 4, color: "red" },

            // Blue
            { row: 2, col: 3, color: "blue" },
            { row: 4, col: 0, color: "blue" },

            // Green
            { row: 2, col: 1, color: "green" },
            { row: 4, col: 2, color: "green" }
        ]
    },

    // ---------------- Level 3 ----------------
    {
        id: 3,
        name: "Level 3",
        difficulty: "Medium",

        rows: 6,
        cols: 6,

        dots: [
            // Blue
            { row: 0, col: 0, color: "blue" },
            { row: 3, col: 0, color: "blue" },

            // Yellow
            { row: 0, col: 1, color: "yellow" },
            { row: 2, col: 4, color: "yellow" },

            // Cyan (E)
            { row: 0, col: 2, color: "cyan" },
            { row: 1, col: 3, color: "cyan" },

            // Orange
            { row: 0, col: 4, color: "orange" },
            { row: 5, col: 0, color: "orange" },

            // Green
            { row: 2, col: 1, color: "green" },
            { row: 3, col: 4, color: "green" },

            // Red
            { row: 5, col: 1, color: "red" },
            { row: 5, col: 5, color: "red" }
        ]
    },

    // ---------------- Level 4 ----------------
    {
        id: 4,
        name: "Level 4",
        difficulty: "Hard",

        rows: 8,
        cols: 8,

        dots: [

            // B
            { row: 0, col: 0, color: "blue" },
            { row: 2, col: 6, color: "blue" },

            // Y
            { row: 0, col: 7, color: "yellow" },
            { row: 1, col: 0, color: "yellow" },

            // G
            { row: 1, col: 5, color: "green" },
            { row: 3, col: 6, color: "green" },

            // R
            { row: 2, col: 0, color: "red" },
            { row: 5, col: 7, color: "red" },

            // C
            { row: 3, col: 2, color: "cyan" },
            { row: 7, col: 2, color: "cyan" },

            // X
            { row: 4, col: 2, color: "pink" },
            { row: 6, col: 1, color: "pink" },

            // O
            { row: 5, col: 2, color: "orange" },
            { row: 7, col: 4, color: "orange" },

            // Z
            { row: 6, col: 4, color: "purple" },
            { row: 7, col: 6, color: "purple" },

            // S
            { row: 6, col: 6, color: "silver" },
            { row: 7, col: 7, color: "silver" }

        ]
    }

];

const COLORS = {

    red: "#e74c3c",
    blue: "#3498db",
    green: "#2ecc71",
    orange: "#f39c12",
    purple: "#9b59b6",
    yellow: "#f1c40f",
    pink: "#ff5fa2",
    cyan: "#00cfd5",

    // Used for S in Level 4
    silver: "#bdc3c7"

};