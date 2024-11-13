export const getInitialGrid = (START_ROW, START_COL, FINISH_ROW, FINISH_COL, ROWS, COLUMNS) => {
    const grid = [];
    for (let row = 0; row < ROWS; row++) {
        const currentRow = [];
        for (let col = 0; col < COLUMNS; col++) {
            currentRow.push(createNode(col, row, START_ROW, START_COL, FINISH_ROW, FINISH_COL));
        }
        grid.push(currentRow);
    }
    return grid;
};

export const createNode = (col, row, START_ROW, START_COL, FINISH_ROW, FINISH_COL) => {
    return {
        col,
        row,
        isStart: row === START_ROW && col === START_COL,
        isFinish: row === FINISH_ROW && col === FINISH_COL,
        distance: Infinity,
        isVisited: false,
        isWall: false,
        previousNode: null,
    };
};

export const getNewGridWithWallToggled = (grid, row, col, START_ROW, START_COL, FINISH_ROW, FINISH_COL) => {
    if ((row === START_ROW && col === START_COL) || (row === FINISH_ROW && col === FINISH_COL)) {
        return grid;
    }
    const node = grid[row][col];
    const newNode = {
        ...node,
        isWall: !node.isWall,
    };
    grid[row][col] = newNode;
    return grid;
};

export const getNewGridWithStartToggled = (grid, row, col) => {
    const node = grid[row][col];
    const newNode = {
        ...node,
        isWall: false,
        isStart: true,
    };
    grid[row][col] = newNode;
    return grid;
};

export const getNewGridWithFinishToggled = (grid, row, col) => {
    const node = grid[row][col];
    const newNode = {
        ...node,
        isWall: false,
        isFinish: true,
    };
    grid[row][col] = newNode;
    return grid;
};

export const removeExistingStartOrEndNode = (grid, row, col) => {
    const node = grid[row][col];
    const newNode = {
        ...node,
        isWall: false,
        isStart: false,
        isFinish: false,
    };
    grid[row][col] = newNode;
    return grid;
};

export const print = (grid) => {
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
            console.log(grid[i][j]);
        }
    }
}