/**
 * Multi-Robot Coordinator
 * Manages multiple vacuum cleaners working simultaneously
 * Distributes dirt cells among robots to optimize cleaning
 */

const AStarVacuum = require('./astar');

class MultiRobotCoordinator {
  constructor(grid, robots) {
    this.grid = grid;
    this.robots = robots;
    this.astar = new AStarVacuum(grid);
  }

  /**
   * Assign dirt cells to robots using nearest-neighbor assignment
   * Each robot gets dirt cells closest to its starting position
   */
  assignDirtToRobots(dirtCells) {
    const assignments = this.robots.map(robot => ({
      robot,
      assignedDirt: []
    }));

    const remainingDirt = [...dirtCells];

    // Assign each dirt cell to the nearest robot
    while (remainingDirt.length > 0) {
      let bestAssignment = null;
      let minDistance = Infinity;
      let dirtIndex = -1;

      // Find the dirt-robot pair with minimum distance
      for (let i = 0; i < remainingDirt.length; i++) {
        const dirt = remainingDirt[i];

        for (const assignment of assignments) {
          // Get the robot's current position (last assigned dirt or start position)
          const robotPos =
            assignment.assignedDirt.length > 0
              ? assignment.assignedDirt[assignment.assignedDirt.length - 1]
              : assignment.robot.startPosition;

          const distance = this.astar.manhattanDistance(robotPos, dirt);

          if (distance < minDistance) {
            minDistance = distance;
            bestAssignment = assignment;
            dirtIndex = i;
          }
        }
      }

      // Assign the dirt to the selected robot
      if (bestAssignment && dirtIndex !== -1) {
        bestAssignment.assignedDirt.push(remainingDirt[dirtIndex]);
        remainingDirt.splice(dirtIndex, 1);
      } else {
        break;
      }
    }

    return assignments;
  }

  /**
   * Run simulation with multiple robots
   * Each robot independently cleans its assigned dirt cells
   */
  simulate() {
    const startTime = Date.now();
    const assignments = this.assignDirtToRobots(this.grid.dirtCells);
    const results = [];

    for (const assignment of assignments) {
      const { robot, assignedDirt } = assignment;

      if (assignedDirt.length === 0) {
        // Robot has no dirt assigned
        results.push({
          robotId: robot.id,
          robotName: robot.name,
          robotColor: robot.color,
          startPosition: robot.startPosition,
          path: [{ ...robot.startPosition, action: 'start' }],
          cellsCleaned: 0,
          totalSteps: 0,
          pathLength: 1,
          executionTime: 0
        });
        continue;
      }

      // Use A* to clean assigned dirt
      const robotResult = this.astar.cleanAllDirt(
        robot.startPosition,
        assignedDirt
      );

      results.push({
        robotId: robot.id,
        robotName: robot.name,
        robotColor: robot.color,
        startPosition: robot.startPosition,
        ...robotResult
      });
    }

    const totalExecutionTime = Date.now() - startTime;

    // Calculate aggregate statistics
    const totalCellsCleaned = results.reduce(
      (sum, r) => sum + r.cellsCleaned,
      0
    );
    const totalSteps = results.reduce((sum, r) => sum + r.totalSteps, 0);

    return {
      robots: results,
      totalCellsCleaned,
      totalSteps,
      totalExecutionTime,
      algorithmUsed: 'A* (Multi-Robot)',
      numberOfRobots: this.robots.length
    };
  }

  /**
   * Alternative assignment: Round-robin distribution
   * Distributes dirt evenly among robots
   */
  assignDirtRoundRobin(dirtCells) {
    const assignments = this.robots.map(robot => ({
      robot,
      assignedDirt: []
    }));

    dirtCells.forEach((dirt, index) => {
      const robotIndex = index % this.robots.length;
      assignments[robotIndex].assignedDirt.push(dirt);
    });

    return assignments;
  }
}

module.exports = MultiRobotCoordinator;
