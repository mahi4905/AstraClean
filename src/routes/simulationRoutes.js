const express = require('express');
const router = express.Router();
const simulationController = require('../controllers/simulationController');

// Simulation routes
router.post('/run', simulationController.runSimulation);
router.get('/history/:gridId', simulationController.getSimulationHistory);
router.get('/all', simulationController.getAllSimulations);
router.get('/:id', simulationController.getSimulation);
router.delete('/:id', simulationController.deleteSimulation);

module.exports = router;
