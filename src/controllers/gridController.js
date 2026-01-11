const Grid = require('../models/Grid');

/**
 * Grid Controller
 * Handles all grid-related operations (CRUD)
 */

// Get all grids
exports.getAllGrids = async (req, res) => {
  try {
    const grids = await Grid.find().sort({ createdAt: -1 });
    res.render('grids/index', {
      title: 'All Grids',
      grids
    });
  } catch (error) {
    console.error('Error fetching grids:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to fetch grids'
    });
  }
};

// Show create grid form
exports.showCreateForm = (req, res) => {
  res.render('grids/create', {
    title: 'Create New Grid'
  });
};

// Create new grid
exports.createGrid = async (req, res) => {
  try {
    const { name, rows, cols, obstacles, dirtCells, robots } = req.body;

    const grid = new Grid({
      name,
      rows: parseInt(rows),
      cols: parseInt(cols),
      obstacles: JSON.parse(obstacles || '[]'),
      dirtCells: JSON.parse(dirtCells || '[]'),
      robots: JSON.parse(robots || '[]')
    });

    await grid.save();

    res.json({
      success: true,
      message: 'Grid created successfully',
      gridId: grid._id
    });
  } catch (error) {
    console.error('Error creating grid:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create grid',
      error: error.message
    });
  }
};

// Get single grid
exports.getGrid = async (req, res) => {
  try {
    const grid = await Grid.findById(req.params.id);

    if (!grid) {
      return res.status(404).render('error', {
        title: 'Not Found',
        message: 'Grid not found'
      });
    }

    res.render('grids/show', {
      title: `Grid: ${grid.name}`,
      grid
    });
  } catch (error) {
    console.error('Error fetching grid:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to fetch grid'
    });
  }
};

// Update grid
exports.updateGrid = async (req, res) => {
  try {
    const { name, obstacles, dirtCells, robots } = req.body;

    const grid = await Grid.findByIdAndUpdate(
      req.params.id,
      {
        name,
        obstacles: JSON.parse(obstacles || '[]'),
        dirtCells: JSON.parse(dirtCells || '[]'),
        robots: JSON.parse(robots || '[]'),
        updatedAt: Date.now()
      },
      { new: true }
    );

    if (!grid) {
      return res.status(404).json({
        success: false,
        message: 'Grid not found'
      });
    }

    res.json({
      success: true,
      message: 'Grid updated successfully',
      grid
    });
  } catch (error) {
    console.error('Error updating grid:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update grid',
      error: error.message
    });
  }
};

// Delete grid
exports.deleteGrid = async (req, res) => {
  try {
    const grid = await Grid.findByIdAndDelete(req.params.id);

    if (!grid) {
      return res.status(404).json({
        success: false,
        message: 'Grid not found'
      });
    }

    res.json({
      success: true,
      message: 'Grid deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting grid:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete grid',
      error: error.message
    });
  }
};

// Show simulator page
exports.showSimulator = async (req, res) => {
  try {
    const grid = await Grid.findById(req.params.id);

    if (!grid) {
      return res.status(404).render('error', {
        title: 'Not Found',
        message: 'Grid not found'
      });
    }

    res.render('simulator/index', {
      title: 'Vacuum Simulator',
      grid
    });
  } catch (error) {
    console.error('Error fetching grid for simulator:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load simulator'
    });
  }
};
