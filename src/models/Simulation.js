const mongoose = require('mongoose');

const SimulationSchema = new mongoose.Schema({
  gridId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Grid',
    required: true
  },
  gridName: String,
  numberOfRobots: {
    type: Number,
    required: true,
    default: 1
  },
  robots: [{
    robotId: String,
    robotName: String,
    robotColor: String,
    startPosition: {
      row: Number,
      col: Number
    },
    path: [{
      row: Number,
      col: Number,
      action: String // 'move', 'clean'
    }],
    cellsCleaned: Number,
    totalSteps: Number,
    pathLength: Number,
    executionTime: Number // in milliseconds
  }],
  totalCellsCleaned: Number,
  totalSteps: Number,
  totalExecutionTime: Number,
  algorithmUsed: {
    type: String,
    default: 'A*'
  },
  heuristicFunction: {
    type: String,
    default: 'Manhattan Distance'
  },
  simulationDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['completed', 'failed', 'in-progress'],
    default: 'completed'
  }
});

// Index for faster queries
SimulationSchema.index({ gridId: 1, simulationDate: -1 });

module.exports = mongoose.model('Simulation', SimulationSchema);
