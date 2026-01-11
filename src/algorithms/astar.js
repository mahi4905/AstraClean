/**
 * A* (A-Star) Search Algorithm Implementation
 * for Robot Vacuum Cleaner Path Planning
 * 
 * Algorithm Overview:
 * - A* is an informed search algorithm that finds the optimal path
 * - Uses f(n) = g(n) + h(n) where:
 *   - g(n): actual cost from start to node n (number of moves)
 *   - h(n): heuristic estimate from n to goal (Manhattan distance)
 *   - f(n): total estimated cost
 * 
 * For vacuum cleaner:
 * 1. Find nearest dirty cell using A*
 * 2. Navigate to it and clean
 * 3. Repeat until all dirt is cleaned
 */

class PriorityQueue {
  constructor() {
    this.items = [];
  }

  enqueue(element, priority) {
    const queueElement = { element, priority };
    let added = false;

    for (let i = 0; i < this.items.length; i++) {
      if (queueElement.priority < this.items[i].priority) {
        this.items.splice(i, 0, queueElement);
        added = true;
        break;
      }
    }

    if (!added) {
      this.items.push(queueElement);
    }
  }

  dequeue() {
    return this.items.shift();
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

class AStarVacuum {
  constructor(grid) {
    this.grid = grid;
    this.rows = grid.rows;
    this.cols = grid.cols;
    this.obstacles = new Set(
      grid.obstacles.map(obs => `${obs.row},${obs.col}`)
    );
  }

  /**
   * Calculate Manhattan Distance heuristic
   * Manhattan distance = |x1 - x2| + |y1 - y2|
   * This is admissible (never overestimates) for grid movement
   */
  manhattanDistance(from, to) {
    return Math.abs(from.row - to.row) + Math.abs(from.col - to.col);
  }

  /**
   * Get valid neighboring cells (up, down, left, right)
   */
  getNeighbors(position) {
    const neighbors = [];
    const directions = [
      { row: -1, col: 0, name: 'UP' },
      { row: 1, col: 0, name: 'DOWN' },
      { row: 0, col: -1, name: 'LEFT' },
      { row: 0, col: 1, name: 'RIGHT' }
    ];

    for (const dir of directions) {
      const newRow = position.row + dir.row;
      const newCol = position.col + dir.col;

      if (this.isValidCell(newRow, newCol)) {
        neighbors.push({
          row: newRow,
          col: newCol,
          direction: dir.name
        });
      }
    }

    return neighbors;
  }

  /**
   * Check if a cell is valid (within bounds and not an obstacle)
   */
  isValidCell(row, col) {
    return (
      row >= 0 &&
      row < this.rows &&
      col >= 0 &&
      col < this.cols &&
      !this.obstacles.has(`${row},${col}`)
    );
  }

  /**
   * Find the nearest dirty cell from current position
   */
  findNearestDirt(currentPos, dirtCells) {
    if (dirtCells.length === 0) return null;

    let nearest = dirtCells[0];
    let minDistance = this.manhattanDistance(currentPos, nearest);

    for (const dirt of dirtCells) {
      const distance = this.manhattanDistance(currentPos, dirt);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = dirt;
      }
    }

    return nearest;
  }

  /**
   * Core A* Search Algorithm
   * Finds optimal path from start to goal
   * 
   * @param {Object} start - Starting position {row, col}
   * @param {Object} goal - Goal position {row, col}
   * @returns {Array} - Path from start to goal
   */
  astar(start, goal) {
    const openSet = new PriorityQueue();
    const closedSet = new Set();
    const gScore = {}; // Cost from start to node
    const fScore = {}; // Estimated total cost (g + h)
    const cameFrom = {}; // For path reconstruction

    const startKey = `${start.row},${start.col}`;
    const goalKey = `${goal.row},${goal.col}`;

    // Initialize starting node
    gScore[startKey] = 0;
    fScore[startKey] = this.manhattanDistance(start, goal);
    openSet.enqueue(start, fScore[startKey]);

    while (!openSet.isEmpty()) {
      const current = openSet.dequeue().element;
      const currentKey = `${current.row},${current.col}`;

      // Goal reached!
      if (currentKey === goalKey) {
        return this.reconstructPath(cameFrom, current);
      }

      closedSet.add(currentKey);

      // Explore neighbors
      const neighbors = this.getNeighbors(current);

      for (const neighbor of neighbors) {
        const neighborKey = `${neighbor.row},${neighbor.col}`;

        if (closedSet.has(neighborKey)) {
          continue;
        }

        // g(n) = cost from start to neighbor
        // Each move costs 1
        const tentativeGScore = gScore[currentKey] + 1;

        // Check if this path to neighbor is better
        if (
          gScore[neighborKey] === undefined ||
          tentativeGScore < gScore[neighborKey]
        ) {
          // This path is the best so far
          cameFrom[neighborKey] = current;
          gScore[neighborKey] = tentativeGScore;
          
          // f(n) = g(n) + h(n)
          fScore[neighborKey] =
            gScore[neighborKey] + this.manhattanDistance(neighbor, goal);

          openSet.enqueue(neighbor, fScore[neighborKey]);
        }
      }
    }

    // No path found
    return null;
  }

  /**
   * Reconstruct path from start to goal
   */
  reconstructPath(cameFrom, current) {
    const path = [current];
    let currentKey = `${current.row},${current.col}`;

    while (cameFrom[currentKey]) {
      current = cameFrom[currentKey];
      path.unshift(current);
      currentKey = `${current.row},${current.col}`;
    }

    return path;
  }

  /**
   * Complete vacuum cleaning simulation
   * Plans path to clean all dirty cells using A*
   * 
   * @param {Object} startPos - Robot starting position
   * @param {Array} dirtCells - Array of dirty cell positions
   * @returns {Object} - Complete path and statistics
   */
  cleanAllDirt(startPos, dirtCells) {
    const startTime = Date.now();
    const fullPath = [];
    const remainingDirt = [...dirtCells];
    let currentPos = { ...startPos };
    let totalSteps = 0;
    let cellsCleaned = 0;

    // Add starting position to path
    fullPath.push({
      ...currentPos,
      action: 'start'
    });

    while (remainingDirt.length > 0) {
      // Find nearest dirty cell
      const targetDirt = this.findNearestDirt(currentPos, remainingDirt);

      if (!targetDirt) break;

      // Use A* to find path to target
      const pathToTarget = this.astar(currentPos, targetDirt);

      if (!pathToTarget) {
        console.error('No path found to dirt at', targetDirt);
        break;
      }

      // Add path to full path (skip first element as it's current position)
      for (let i = 1; i < pathToTarget.length; i++) {
        fullPath.push({
          ...pathToTarget[i],
          action: 'move'
        });
        totalSteps++;
      }

      // Clean the dirt
      fullPath[fullPath.length - 1].action = 'clean';
      cellsCleaned++;

      // Remove cleaned dirt from remaining dirt
      const dirtIndex = remainingDirt.findIndex(
        d => d.row === targetDirt.row && d.col === targetDirt.col
      );
      if (dirtIndex !== -1) {
        remainingDirt.splice(dirtIndex, 1);
      }

      // Update current position
      currentPos = targetDirt;
    }

    const executionTime = Date.now() - startTime;

    return {
      path: fullPath,
      totalSteps,
      cellsCleaned,
      pathLength: fullPath.length,
      executionTime,
      success: remainingDirt.length === 0
    };
  }
}

module.exports = AStarVacuum;
