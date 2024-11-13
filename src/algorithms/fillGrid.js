const wallProbability = 0.26;

export const fillGrid = (grid, start, end, rows, columns) => {
    
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            document.getElementById(`node-${i}-${j}`).classList.remove('node-visited');
            
            if ((i == start.row && j == start.col) || (i == end.row && j == end.col)) continue;
            const node = grid[i][j];
            const newNode1 = {
                ...node,
                distance: Infinity,
                isVisited: false,
                previousNode: null,
            };
            if (Math.random() < wallProbability) {
                const newNode2 = {
                    ...node,
                    isWall: true,
                    distance: Infinity,
                    isVisited: false,
                    previousNode: null,
                };
                grid[i][j] = newNode2;
            }
            else {
                grid[i][j] = newNode1;
            }
        }
    }
    return grid;
}
export const removeAllExtraClasses = (grid, sr, sc, er, ec, rows, columns) => {
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            document.getElementById(`node-${i}-${j}`).className = 'node';
        }
    }
    document.getElementById(`node-${sr}-${sc}`).classList.add('node-start');
    document.getElementById(`node-${er}-${ec}`).classList.add('node-finish');

    return grid;
}

export const removeAnimationClasses = (grid, rows, columns) => {
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            const element = document.getElementById(`node-${i}-${j}`);
            element.classList.remove('node-visited');
            element.classList.remove('node-shortest-path');
            element.classList.remove('node-visited-without-animation');
            element.classList.remove('node-shortest-path-without-animation');
            const node = grid[i][j];
            const newNode = {
                ...node,
                distance: Infinity,
                isVisited: false,
                previousNode: null,
            };
            grid[i][j] = newNode;
        }
    }
    return grid;
}

export const createMaze = (grid, startNode, finishNode) => {
    const directions = [[-2, 0], [2, 0], [0, -2], [0, 2]]; 
    const stack = [];
    
    function fillCompleteGridWithWalls() {
        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[0].length; col++) {
                
                if (row === 0 || row === grid.length - 1 || col === 0 || col === grid[0].length-1) {
                    grid[row][col].isWall = true;  
                } else if (
                    (row === startNode.row && col === startNode.col) ||
                    (row === finishNode.row && col === finishNode.col)
                ) {9
                    grid[row][col].isWall = false;  
                } else {
                    grid[row][col].isWall = true;   
                }
                grid[row][col].isVisited = false;  
            }
        }
    }

    function carvePath(node) {
        node.isVisited = true;
        node.isWall = false;  
        stack.push(node);

        while (stack.length > 0) {
            const currentNode = stack[stack.length - 1];
            const neighbors = getUnvisitedNeighbors(currentNode);

            if (neighbors.length > 0) {
                const randomNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
                
                removeWall(currentNode, randomNeighbor);       
                
                randomNeighbor.isVisited = true;
                randomNeighbor.isWall = false;
                stack.push(randomNeighbor);
            } else {
                stack.pop();  
            }
        }
    }

    function getUnvisitedNeighbors(node) {
        const neighbors = [];
        for (let i = 0; i < 4; i++) {
            const [dx, dy] = directions[i];
            const newRow = node.row + dx;
            const newCol = node.col + dy;
            
            if (newRow > 0 && newRow < grid.length - 1 &&
                newCol > 0 && newCol < grid[0].length - 1) {
                const neighbor = grid[newRow][newCol];
                if (!neighbor.isVisited && neighbor.isWall) {  
                    neighbors.push(neighbor);
                }
            }
        }
        return neighbors;
    }

    function removeWall(node1, node2) {
        const wallRow = (node1.row + node2.row) / 2;
        const wallCol = (node1.col + node2.col) / 2;

        
        if (grid[wallRow] && grid[wallRow][wallCol]) {
            grid[wallRow][wallCol].isWall = false;  
        }
    }

    function ensureStartAndFinishNodesPathIsOpen() {        
            const possibleMoves = [[0, 1], [0, -1], [1, 0], [-1, 0]];
            for (let i = 0; i < possibleMoves.length; i++) {
                const [dx, dy] = possibleMoves[i];
                const newFinishRow = finishNode.row + dx;
                const newFinishCol = finishNode.col + dy;
                const newStartRow = startNode.row + dx;
                const newStartCol = startNode.col + dy;
                if (newFinishRow >= 0 && newFinishRow < grid.length-1 && newFinishCol >= 0 && newFinishCol < grid[0].length-1) {
                    grid[newFinishRow][newFinishCol].isWall = false;
                }
                if (newStartRow >= 0 && newStartRow < grid.length-1 && newStartCol >= 0 && newStartCol < grid[0].length-1) {
                    grid[newStartRow][newStartCol].isWall = false;
                }
            }
        grid[startNode.row][startNode.col].isWall = false;  
        grid[finishNode.row][finishNode.col].isWall = false;  
    }
    
    fillCompleteGridWithWalls();  
    carvePath(startNode);  
    ensureStartAndFinishNodesPathIsOpen();  

    return grid;
};


