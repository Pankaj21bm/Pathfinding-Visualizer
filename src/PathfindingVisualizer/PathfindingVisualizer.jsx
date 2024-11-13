import React, { useState, useEffect } from 'react';
import Node from './Node/Node';
import './PathfindingVisualizer.css';
import { dijkstra, getNodesInShortestPathOrderDIJKSTRA } from '../algorithms/dijkstra';
import { fillGrid, createMaze, removeAllExtraClasses, removeAnimationClasses } from '../algorithms/fillGrid';
import { getInitialGrid, getNewGridWithWallToggled, getNewGridWithStartToggled, getNewGridWithFinishToggled, removeExistingStartOrEndNode } from '../functions/functions';
import { dfs, getNodesInShortestPathOrderDFS } from '../algorithms/dfs';
import { bfs, getNodesInShortestPathOrderBFS } from '../algorithms/bfs';
const ROWS = 45;
const COLUMNS = 91;

const PathfindingVisualizer = () => {
  const [grid, setGrid] = useState([]);
  const [changeGrid, setChangeGrid] = useState(true);
  const [didGridChange, setdidGridChange] = useState(0);
  const [mouseIsPressed, setMouseIsPressed] = useState(false);
  const [startNodeCondition, setStartNodeCondition] = useState(false);
  const [finishNodeCondition, setFinishNodeCondition] = useState(false);
  const [onceAnimationDone, setOnceAnimationDone] = useState(false);
  const [START_ROW, setSTART_ROW] = useState(5);
  const [START_COL, setSTART_COL] = useState(5);
  const [FINISH_ROW, setFINISH_ROW] = useState(40);
  const [FINISH_COL, setFINISH_COL] = useState(74);
  const [whichAlgorithmIsGoingOn, setWhichAlgorithmIsGoingOn] = useState('dijkstra')
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenA, setIsOpenA] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  const toggleDropdown1 = () => {
    setIsOpenA(!isOpenA);
  };


  useEffect(() => {
    if (changeGrid === true) {
      setGrid(getInitialGrid(START_ROW, START_COL, FINISH_ROW, FINISH_COL, ROWS, COLUMNS));
      setChangeGrid(false);
      setOnceAnimationDone(false);
      setWhichAlgorithmIsGoingOn('dijkstra');
    }
  }, [changeGrid, didGridChange]);

  const resetGrid = () => {
    setGrid(removeAllExtraClasses(grid, START_ROW, START_COL, FINISH_ROW, FINISH_COL, ROWS, COLUMNS));
    setChangeGrid(true);
  }

  const fillRandom = () => {
    const startNode = grid[START_ROW][START_COL];
    const finishNode = grid[FINISH_ROW][FINISH_COL];
    const updated = fillGrid(grid, startNode, finishNode, ROWS, COLUMNS);
    setGrid(updated);
    setdidGridChange((prev) => prev + 1);
  }
  const buildMaze = () => {
    const newGrid = removeAnimationClasses(grid, ROWS, COLUMNS);
    setGrid(newGrid);
    setdidGridChange((prev) => prev + 1);
    const startNode = grid[START_ROW][START_COL];
    const finishNode = grid[FINISH_ROW][FINISH_COL];
    const updated = createMaze(grid, startNode, finishNode);
    setGrid(updated);
    setdidGridChange((prev) => prev + 1);
  }
  const handleMouseDown = (row, col) => {
    const newGrid = getNewGridWithWallToggled(grid, row, col, START_ROW, START_COL, FINISH_ROW, FINISH_COL);
    setGrid(newGrid);
    setMouseIsPressed(true);
    setdidGridChange((prev) => prev + 1);
  };

  const handleMouseEnter = (row, col) => {
    if (!mouseIsPressed) return;
    const newGrid = getNewGridWithWallToggled(grid, row, col, START_ROW, START_COL, FINISH_ROW, FINISH_COL);
    setGrid(newGrid);
    setdidGridChange((prev) => prev + 1);
  };

  const handleMouseUp = () => {
    setMouseIsPressed(false);
    setdidGridChange((prev) => prev + 1);
  };

  const animateAlgorithmWithTimeOut = (visitedNodesInOrder, nodesInShortestPathOrder) => {
    for (let i = 0; i <= visitedNodesInOrder.length; i++) {
      if (i === 0 || i === visitedNodesInOrder.length-1) continue;
      if (i === visitedNodesInOrder.length) {
        setTimeout(() => {
          animateShortestPathWithTimeOut(nodesInShortestPathOrder);
        }, 3 * i);
        return;
      }
      setTimeout(() => {
        const node = visitedNodesInOrder[i];
        document.getElementById(`node-${node.row}-${node.col}`).className =
          'node node-visited';
      }, 3 * i);
    }
  };


  const animateShortestPathWithTimeOut = nodesInShortestPathOrder => {
    for (let i = 1; i < nodesInShortestPathOrder.length - 1; i++) {
      setTimeout(() => {
        const node = nodesInShortestPathOrder[i];
        document.getElementById(`node-${node.row}-${node.col}`).className =
          'node node-shortest-path';
      }, 7 * i);
    }
  };

  const animateAlgorithmWithOutTimeOut = (visitedNodesInOrder, nodesInShortestPathOrder) => {
    for (let i = 0; i <= visitedNodesInOrder.length; i++) {
      if (i === 0 || i === visitedNodesInOrder.length - 1) continue;
      if (i === visitedNodesInOrder.length) {
        animateShortestPathWithOutTimeOut(nodesInShortestPathOrder);
        return;
      }
      const node = visitedNodesInOrder[i];
      document.getElementById(`node-${node.row}-${node.col}`).className =
        'node node-visited-without-animation';
    }
  };

  const animateShortestPathWithOutTimeOut = nodesInShortestPathOrder => {
    for (let i = 1; i < nodesInShortestPathOrder.length - 1; i++) {
      const node = nodesInShortestPathOrder[i];
      document.getElementById(`node-${node.row}-${node.col}`).className =
        'node node-shortest-path-without-animation';
    }
  };


  const visualizeAlgorithm = (sr, sc, er, ec, wantAnimation, algo) => {
    setWhichAlgorithmIsGoingOn(algo);
    const newGrid = removeAnimationClasses(grid, ROWS, COLUMNS);
    setGrid(newGrid);
    setdidGridChange((prev) => prev + 1);
    const startNode = grid[sr][sc];
    const finishNode = grid[er][ec];
    let visitedNodesInOrder = [];
    let nodesInShortestPathOrder = [];
    if (algo === 'dijkstra') {
      visitedNodesInOrder = dijkstra(grid, startNode, finishNode);
      nodesInShortestPathOrder = getNodesInShortestPathOrderDIJKSTRA(finishNode);      
    }
    else if (algo === 'bfs') {
      visitedNodesInOrder = bfs(grid, startNode, finishNode);
      nodesInShortestPathOrder = getNodesInShortestPathOrderBFS(finishNode);      
    }
    else if (algo === 'dfs') {
      visitedNodesInOrder = dfs(grid, startNode, finishNode);
      nodesInShortestPathOrder = getNodesInShortestPathOrderDFS(finishNode);      
    }
    // console.log(nodesInShortestPathOrder);
    if (!onceAnimationDone || wantAnimation) {
      animateAlgorithmWithTimeOut(visitedNodesInOrder, nodesInShortestPathOrder);
      setOnceAnimationDone(true);
    }
    else {
      animateAlgorithmWithOutTimeOut(visitedNodesInOrder, nodesInShortestPathOrder);
    }
  };

  const handleStartSet = () => {
    setFinishNodeCondition(false);
    setStartNodeCondition(true);
  }
  const handleEndSet = () => {
    setStartNodeCondition(false);
    setFinishNodeCondition(true);
  }

  const handleNodeClick = (e, row, col) => {
    if (startNodeCondition) {
      if (row === FINISH_ROW && col === FINISH_COL) return;
      setGrid(removeAnimationClasses(grid, ROWS, COLUMNS));
      setdidGridChange((prev) => prev + 1);
      let newGrid = removeExistingStartOrEndNode(grid, START_ROW, START_COL);
      setGrid(newGrid);
      setdidGridChange((prev) => prev + 1);
      let newGrid1 = getNewGridWithStartToggled(grid, row, col);
      setSTART_ROW(row);
      setSTART_COL(col);
      setGrid(newGrid1);
      setdidGridChange((prev) => prev + 1);
      if (onceAnimationDone) {
        visualizeAlgorithm(row, col, FINISH_ROW, FINISH_COL, false, whichAlgorithmIsGoingOn);
      }
      setStartNodeCondition(false);
    }
    else if (finishNodeCondition) {
      if (row === START_ROW && col === START_COL) return;
      setGrid(removeAnimationClasses(grid, ROWS, COLUMNS));
      setdidGridChange((prev) => prev + 1);
      let newGrid = removeExistingStartOrEndNode(grid, FINISH_ROW, FINISH_COL);
      setGrid(newGrid);
      setdidGridChange((prev) => prev + 1);
      let newGrid1 = getNewGridWithFinishToggled(grid, row, col);
      setFINISH_ROW(row);
      setFINISH_COL(col);
      setGrid(newGrid1);
      setdidGridChange((prev) => prev + 1);
      if (onceAnimationDone) {
        visualizeAlgorithm(START_ROW, START_COL, row, col, false, whichAlgorithmIsGoingOn);
      }
      setFinishNodeCondition(false);
    }
  }

  return (
    <>
      <div id='buttons' >
        <button className={`button ${startNodeCondition ? 'clicked' : ''}`} onClick={handleStartSet}>
          CHOOSE START
        </button>
        <button className={`button ${finishNodeCondition ? 'clicked' : ''}`} onClick={handleEndSet}>
          CHOOSE FINISH
        </button>
        <button className='button' onClick={resetGrid}>
          RESET
        </button>
        <div className="dropdown">
          <button className="dropbtn" onClick={toggleDropdown1}>
            VISUALIZE
          </button>
          {isOpenA && (
            <div className="dropdown-content">
              <button className='button' onClick={() => visualizeAlgorithm(START_ROW, START_COL, FINISH_ROW, FINISH_COL, true,'dijkstra')}>
                VISUALIZE DIJKSTRA
              </button>
              <button className='button' onClick={() => visualizeAlgorithm(START_ROW, START_COL, FINISH_ROW, FINISH_COL, true,'bfs')}>
                VISUALIZE BFS
              </button>
              <button className='button' onClick={() => visualizeAlgorithm(START_ROW, START_COL, FINISH_ROW, FINISH_COL, true,'dfs')}>
                VISUALIZE DFS
              </button>
            </div>
          )}
        </div>
        <div className="dropdown">
          <button className="dropbtn" onClick={toggleDropdown}>
            GENERATE WALLS
          </button>
          {isOpen && (
            <div className="dropdown-content">
              <button className="button" onClick={fillRandom}>
                RANDOM WALLS
              </button>
              <button className="button" onClick={buildMaze}>
                CONVERT TO MAZE
              </button>
            </div>
          )}
        </div>

      </div>
      <div className="grid">
        {grid.map((row, rowIdx) => {
          return (
            <div key={rowIdx}>
              {row.map((node, nodeIdx) => {
                const { row, col, isFinish, isStart, isWall } = node;
                return (
                  <Node
                    key={`${rowIdx}-${nodeIdx}`}
                    row={row}
                    col={col}
                    isFinish={isFinish}
                    isStart={isStart}
                    isWall={isWall}
                    mouseIsPressed={mouseIsPressed}
                    onMouseDown={(row, col) => handleMouseDown(row, col)}
                    onMouseEnter={(row, col) => handleMouseEnter(row, col)}
                    onMouseUp={() => handleMouseUp()}
                    onNodeClick={(e, row, col) => handleNodeClick(e, row, col)}></Node>
                );
              })}
            </div>
          );
        })}
      </div>
    </>
  );
};


export default PathfindingVisualizer;
