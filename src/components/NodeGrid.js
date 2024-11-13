import React from 'react';
import Node from '../PathfindingVisualizer/Node/Node';

const NodeGrid = ({ grid, mouseIsPressed, handleMouseDown, handleMouseEnter, handleMouseUp, handleNodeClick }) => (
    <div className="grid">
        {grid.map((row, rowIdx) => (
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
                            onMouseDown={() => handleMouseDown(row, col)}
                            onMouseEnter={() => handleMouseEnter(row, col)}
                            onMouseUp={handleMouseUp}
                            onNodeClick={(e) => handleNodeClick(e, row, col)}
                        />
                    );
                })}
            </div>
        ))}
    </div>
);

export default NodeGrid;
