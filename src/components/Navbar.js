import React from 'react';
import './Navbar.css';

const Navbar = ({
    handleStartSet,
    handleEndSet,
    resetGrid,
    visualizeDijkstra,
    fillRandom,
    buildMaze,
    startNodeCondition,
    finishNodeCondition,
    toggleDropdown,
    isOpen,
}) => (
    <nav className="navbar">
        <ul className="navbar-menu">
            <li>
                <button className={`navbar-button ${startNodeCondition ? 'clicked' : ''}`} onClick={handleStartSet}>
                    CHOOSE START
                </button>
            </li>
            <li>
                <button className={`navbar-button ${finishNodeCondition ? 'clicked' : ''}`} onClick={handleEndSet}>
                    CHOOSE FINISH
                </button>
            </li>
            <li>
                <button className='navbar-button' onClick={resetGrid}>
                    RESET
                </button>
            </li>
            <li>
                <button className='navbar-button' onClick={() => visualizeDijkstra(true)}>
                    VISUALIZE ALGORITHM
                </button>
            </li>
            <li className="navbar-dropdown">
                <button className="navbar-dropdown-button" onClick={toggleDropdown}>
                    GENERATE WALLS
                </button>
                {isOpen && (
                    <div className="navbar-dropdown-content">
                        <button className="navbar-dropdown-item" onClick={fillRandom}>
                            RANDOM WALLS
                        </button>
                        <button className="navbar-dropdown-item" onClick={buildMaze}>
                            CONVERT TO MAZE
                        </button>
                    </div>
                )}
            </li>
        </ul>
    </nav>
);

export default Navbar;
