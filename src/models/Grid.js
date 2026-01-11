const mongoose = require('mongoose');

const GridSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  rows: {
    type: Number,
    required: true,
    min: 5,
    max: 50
  },
  cols: {
    type: Number,
    required: true,
    min: 5,
    max: 50
  },
  obstacles: [{
    row: Number,
    col: Number
  }],
  dirtCells: [{
    row: Number,
    col: Number
  }],
  robots: [{
    id: String,
    name: String,
    color: String,
    startPosition: {
      row: Number,
      col: Number
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt timestamp before saving
GridSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Instance method to check if a cell is an obstacle
GridSchema.methods.isObstacle = function(row, col) {
  return this.obstacles.some(obs => obs.row === row && obs.col === col);
};

// Instance method to check if a cell has dirt
GridSchema.methods.hasDirt = function(row, col) {
  return this.dirtCells.some(dirt => dirt.row === row && dirt.col === col);
};

// Instance method to check if a cell is valid (within bounds and not an obstacle)
GridSchema.methods.isValidCell = function(row, col) {
  return row >= 0 && row < this.rows && 
         col >= 0 && col < this.cols && 
         !this.isObstacle(row, col);
};

module.exports = mongoose.model('Grid', GridSchema);
