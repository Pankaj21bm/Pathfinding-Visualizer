export function dfs(grid, startNode, finishNode) {
    const visitedNodesInOrder = [];
    dfsHelper(startNode, finishNode, grid, visitedNodesInOrder, null);
    return visitedNodesInOrder;
}

function dfsHelper(node, finishNode, grid, visitedNodesInOrder, previousNode) {
    if (node === finishNode) { 
        node.previousNode = previousNode;
        return true;
    }
    if (node.isVisited || node.isWall) return false;
    node.isVisited = true;
    node.previousNode = previousNode;
    visitedNodesInOrder.push(node);
    const neighbors = getUnvisitedNeighbors(node, grid);
    for (const neighbor of neighbors) {
        if (dfsHelper(neighbor, finishNode, grid, visitedNodesInOrder, node)) return true;
    }
    return false;
}

function getUnvisitedNeighbors(node, grid) {
    const neighbors = [];
    const { col, row } = node;
    if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1]);
    if (row < grid.length - 1) neighbors.push(grid[row + 1][col]);
    if (row > 0) neighbors.push(grid[row - 1][col]);
    if (col > 0) neighbors.push(grid[row][col - 1]);
    return neighbors.filter(neighbor => !neighbor.isVisited);
}

export function getNodesInShortestPathOrderDFS(finishNode) {
    const nodesInShortestPathOrder = [];
    let currentNode = finishNode;
    while (currentNode !== null) {
        nodesInShortestPathOrder.unshift(currentNode);
        currentNode = currentNode.previousNode;
    }
    return nodesInShortestPathOrder;
}