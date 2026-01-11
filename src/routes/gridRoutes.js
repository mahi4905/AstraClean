const express = require('express');
const router = express.Router();
const gridController = require('../controllers/gridController');

// Grid routes
router.get('/', gridController.getAllGrids);
router.get('/create', gridController.showCreateForm);
router.post('/', gridController.createGrid);
router.get('/:id', gridController.getGrid);
router.put('/:id', gridController.updateGrid);
router.delete('/:id', gridController.deleteGrid);
router.get('/:id/simulate', gridController.showSimulator);

module.exports = router;
