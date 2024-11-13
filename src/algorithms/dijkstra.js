export function dijkstra(grid, startNode, finishNode) {
  const visitedNodesInOrder = [];
  startNode.distance = 0;
  const heap = [];
  addElementToHeap(heap, startNode);
  while (!isHeapEmpty(heap)) {
    const closestNode = removeRootFromHeap(heap);
    if (!closestNode) return visitedNodesInOrder;
    if (closestNode.isWall) continue;
    if (closestNode.distance === Infinity) return visitedNodesInOrder;
    closestNode.isVisited = true;
    visitedNodesInOrder.push(closestNode);
    if (closestNode === finishNode) return visitedNodesInOrder;
    updateUnvisitedNeighbors(closestNode, heap, grid);
  }
  return visitedNodesInOrder;
}


function updateUnvisitedNeighbors(node, heap, grid) {
  const unvisitedNeighbors = getUnvisitedNeighbors(node, grid);
  for (const neighbor of unvisitedNeighbors) {
    neighbor.distance = node.distance + 1;
    neighbor.previousNode = node;
    neighbor.isVisited = true;
    addElementToHeap(heap, neighbor);
  }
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


export function getNodesInShortestPathOrderDIJKSTRA(finishNode) {
  const nodesInShortestPathOrder = [];
  let currentNode = finishNode;
  while (currentNode !== null) {
    nodesInShortestPathOrder.unshift(currentNode);
    currentNode = currentNode.previousNode;
  }
  return nodesInShortestPathOrder;
}


function heapifyUp(arr, index) {
  while (index > 0) {
    const parentIndex = Math.floor((index - 1) / 2);
    if (arr[parentIndex].distance <= arr[index].distance) break;
    swap(arr, parentIndex, index);
    index = parentIndex;
  }
}

function heapifyDown(arr, index) {
  while (true) {
    const leftChildIndex = 2 * index + 1;
    const rightChildIndex = 2 * index + 2;
    let smallest = index;

    if (leftChildIndex < arr.length && arr[leftChildIndex].distance < arr[smallest].distance) {
      smallest = leftChildIndex;
    }

    if (rightChildIndex < arr.length && arr[rightChildIndex].distance < arr[smallest].distance) {
      smallest = rightChildIndex;
    }

    if (smallest === index) break;
    swap(arr, smallest, index);
    index = smallest;
  }
}

function swap(arr, i, j) {
  [arr[i], arr[j]] = [arr[j], arr[i]];
}

function addElementToHeap(heap, element) {
  heap.push(element);
  heapifyUp(heap, heap.length - 1);
}

function removeRootFromHeap(heap) {
  if (heap.length === 0) return null;
  if (heap.length === 1) return heap.pop();

  const root = heap[0];
  heap[0] = heap.pop();
  heapifyDown(heap, 0);
  return root;
}

function isHeapEmpty(heap) {
  return heap.length === 0;
}