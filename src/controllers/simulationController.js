const Grid = require('../models/Grid');
const Simulation = require('../models/Simulation');
const AStarVacuum = require('../algorithms/astar');
const MultiRobotCoordinator = require('../algorithms/multiRobot');

/**
 * Simulation Controller
 * Handles running A* simulations and storing results
 */

// Run A* simulation
exports.runSimulation = async (req, res) => {
  try {
    const { gridId } = req.body;

    // Fetch the grid
    const grid = await Grid.findById(gridId);

    if (!grid) {
      return res.status(404).json({
        success: false,
        message: 'Grid not found'
      });
    }

    // Check if there are robots
    if (!grid.robots || grid.robots.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No robots configured for this grid'
      });
    }

    let simulationResult;

    if (grid.robots.length === 1) {
      // Single robot simulation
      const robot = grid.robots[0];
      const astar = new AStarVacuum(grid);

      const result = astar.cleanAllDirt(robot.startPosition, grid.dirtCells);

      simulationResult = {
        robots: [
          {
            robotId: robot.id,
            robotName: robot.name,
            robotColor: robot.color,
            startPosition: robot.startPosition,
            ...result
          }
        ],
        totalCellsCleaned: result.cellsCleaned,
        totalSteps: result.totalSteps,
        totalExecutionTime: result.executionTime,
        algorithmUsed: 'A*',
        numberOfRobots: 1
      };
    } else {
      // Multi-robot simulation
      const coordinator = new MultiRobotCoordinator(grid, grid.robots);
      simulationResult = coordinator.simulate();
    }

    // Save simulation to database
    const simulation = new Simulation({
      gridId: grid._id,
      gridName: grid.name,
      numberOfRobots: grid.robots.length,
      robots: simulationResult.robots,
      totalCellsCleaned: simulationResult.totalCellsCleaned,
      totalSteps: simulationResult.totalSteps,
      totalExecutionTime: simulationResult.totalExecutionTime,
      algorithmUsed: simulationResult.algorithmUsed,
      heuristicFunction: 'Manhattan Distance',
      status: 'completed'
    });

    await simulation.save();

    res.json({
      success: true,
      message: 'Simulation completed successfully',
      simulation: {
        id: simulation._id,
        ...simulationResult
      }
    });
  } catch (error) {
    console.error('Error running simulation:', error);
    res.status(500).json({
      success: false,
      message: 'Simulation failed',
      error: error.message
    });
  }
};

// Get simulation history for a grid
exports.getSimulationHistory = async (req, res) => {
  try {
    const { gridId } = req.params;

    const simulations = await Simulation.find({ gridId })
      .sort({ simulationDate: -1 })
      .limit(10);

    res.json({
      success: true,
      simulations
    });
  } catch (error) {
    console.error('Error fetching simulation history:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch simulation history',
      error: error.message
    });
  }
};

// Get single simulation details
exports.getSimulation = async (req, res) => {
  try {
    const simulation = await Simulation.findById(req.params.id).populate(
      'gridId'
    );

    if (!simulation) {
      return res.status(404).json({
        success: false,
        message: 'Simulation not found'
      });
    }

    res.json({
      success: true,
      simulation
    });
  } catch (error) {
    console.error('Error fetching simulation:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch simulation',
      error: error.message
    });
  }
};

// Get all simulations
exports.getAllSimulations = async (req, res) => {
  try {
    const simulations = await Simulation.find()
      .populate('gridId')
      .sort({ simulationDate: -1 })
      .limit(50);

    res.render('simulations/index', {
      title: 'Simulation History',
      simulations
    });
  } catch (error) {
    console.error('Error fetching simulations:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to fetch simulations'
    });
  }
};

// Delete simulation
exports.deleteSimulation = async (req, res) => {
  try {
    const simulation = await Simulation.findByIdAndDelete(req.params.id);

    if (!simulation) {
      return res.status(404).json({
        success: false,
        message: 'Simulation not found'
      });
    }

    res.json({
      success: true,
      message: 'Simulation deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting simulation:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete simulation',
      error: error.message
    });
  }
};
