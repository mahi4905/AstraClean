/**
 * Vacuum Simulator - A* Visualization
 */

const canvas = document.getElementById('gridCanvas');
const ctx = canvas.getContext('2d');

const CELL_SIZE = 35;
const PADDING = 2;

let simulationData = null;
let currentStep = 0;
let isPlaying = false;
let animationSpeed = 500;
let animationInterval = null;

// Initialize
function init() {
  setupCanvas();
  drawInitialGrid();
  setupEventListeners();
}

/**
 * Setup canvas size
 */
function setupCanvas() {
  canvas.width = GRID_DATA.cols * CELL_SIZE;
  canvas.height = GRID_DATA.rows * CELL_SIZE;
}

/**
 * Draw initial grid state
 */
function drawInitialGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw grid cells
  for (let row = 0; row < GRID_DATA.rows; row++) {
    for (let col = 0; col < GRID_DATA.cols; col++) {
      drawCell(row, col, '#ffffff');
    }
  }

  // Draw obstacles
  GRID_DATA.obstacles.forEach(obs => {
    drawCell(obs.row, obs.col, '#5a6c7d');
  });

  // Draw dirt
  GRID_DATA.dirtCells.forEach(dirt => {
    drawDirt(dirt.row, dirt.col);
  });

  // Draw robots at start positions
  GRID_DATA.robots.forEach(robot => {
    drawRobot(robot.startPosition.row, robot.startPosition.col, robot.color, robot.name);
  });
}

/**
 * Draw a cell
 */
function drawCell(row, col, color) {
  const x = col * CELL_SIZE;
  const y = row * CELL_SIZE;

  ctx.fillStyle = color;
  ctx.fillRect(x + PADDING, y + PADDING, CELL_SIZE - PADDING * 2, CELL_SIZE - PADDING * 2);

  // Draw border
  ctx.strokeStyle = '#e0e0e0';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, CELL_SIZE, CELL_SIZE);
}

/**
 * Draw dirt particle
 */
function drawDirt(row, col) {
  const x = col * CELL_SIZE + CELL_SIZE / 2;
  const y = row * CELL_SIZE + CELL_SIZE / 2;

  ctx.fillStyle = '#4CAF50';
  ctx.beginPath();
  ctx.arc(x, y, 6, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draw robot
 */
function drawRobot(row, col, color, label = '') {
  const x = col * CELL_SIZE + CELL_SIZE / 2;
  const y = row * CELL_SIZE + CELL_SIZE / 2;

  // Draw robot body
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 12, 0, Math.PI * 2);
  ctx.fill();

  // Draw border
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Draw shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
  ctx.shadowBlur = 5;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 2;
  
  // Reset shadow
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
}

/**
 * Draw path
 */
function drawPath(path, color) {
  if (path.length < 2) return;

  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.globalAlpha = 0.5;

  ctx.beginPath();
  const start = path[0];
  ctx.moveTo(
    start.col * CELL_SIZE + CELL_SIZE / 2,
    start.row * CELL_SIZE + CELL_SIZE / 2
  );

  for (let i = 1; i < path.length; i++) {
    const point = path[i];
    ctx.lineTo(
      point.col * CELL_SIZE + CELL_SIZE / 2,
      point.row * CELL_SIZE + CELL_SIZE / 2
    );
  }

  ctx.stroke();
  ctx.globalAlpha = 1;
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
  document.getElementById('runSimulation').addEventListener('click', runSimulation);
  document.getElementById('stepForward').addEventListener('click', stepForward);
  document.getElementById('resetSimulation').addEventListener('click', resetSimulation);
  document.getElementById('speedControl').addEventListener('input', (e) => {
    animationSpeed = 1100 - (e.target.value * 100);
    if (isPlaying) {
      clearInterval(animationInterval);
      startAnimation();
    }
  });
}

/**
 * Run simulation
 */
async function runSimulation() {
  const runBtn = document.getElementById('runSimulation');
  runBtn.disabled = true;
  runBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Running...';

  document.getElementById('status').textContent = 'Running...';

  try {
    const response = await fetch('/api/simulation/run', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        gridId: GRID_DATA._id
      })
    });

    const data = await response.json();

    if (data.success) {
      simulationData = data.simulation;
      currentStep = 0;

      // Update statistics
      document.getElementById('totalSteps').textContent = simulationData.totalSteps;
      document.getElementById('cellsCleaned').textContent = simulationData.totalCellsCleaned;
      document.getElementById('executionTime').textContent = simulationData.totalExecutionTime + ' ms';
      document.getElementById('status').textContent = 'Completed';

      // Enable controls
      document.getElementById('stepForward').disabled = false;
      document.getElementById('resetSimulation').disabled = false;

      // Display path details
      displayPathDetails();

      // Start animation
      startAnimation();
    } else {
      alert('Simulation failed: ' + data.message);
      document.getElementById('status').textContent = 'Failed';
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Failed to run simulation');
    document.getElementById('status').textContent = 'Error';
  } finally {
    runBtn.disabled = false;
    runBtn.innerHTML = '<i class="fas fa-play"></i> Run Simulation';
  }
}

/**
 * Start animation
 */
function startAnimation() {
  if (!simulationData) return;

  isPlaying = true;

  animationInterval = setInterval(() => {
    if (currentStep >= getTotalSteps()) {
      stopAnimation();
      return;
    }

    visualizeStep(currentStep);
    currentStep++;

    // Update progress
    const progress = (currentStep / getTotalSteps()) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = 
      `Step ${currentStep} of ${getTotalSteps()}`;
  }, animationSpeed);
}

/**
 * Stop animation
 */
function stopAnimation() {
  isPlaying = false;
  if (animationInterval) {
    clearInterval(animationInterval);
    animationInterval = null;
  }
}

/**
 * Get total steps across all robots
 */
function getTotalSteps() {
  if (!simulationData) return 0;
  return Math.max(...simulationData.robots.map(r => r.path.length));
}

/**
 * Visualize a specific step
 */
function visualizeStep(step) {
  drawInitialGrid();

  const remainingDirt = [...GRID_DATA.dirtCells];

  // Draw each robot's position and path at this step
  simulationData.robots.forEach(robotData => {
    if (step < robotData.path.length) {
      const pathSoFar = robotData.path.slice(0, step + 1);
      
      // Draw path
      drawPath(pathSoFar, robotData.robotColor);

      // Get current position
      const currentPos = robotData.path[step];

      // Remove dirt if cleaned
      if (currentPos.action === 'clean') {
        const dirtIndex = remainingDirt.findIndex(
          d => d.row === currentPos.row && d.col === currentPos.col
        );
        if (dirtIndex !== -1) {
          remainingDirt.splice(dirtIndex, 1);
        }
      }

      // Draw robot at current position
      drawRobot(currentPos.row, currentPos.col, robotData.robotColor);
    }
  });

  // Redraw remaining dirt
  remainingDirt.forEach(dirt => {
    drawDirt(dirt.row, dirt.col);
  });
}

/**
 * Step forward one step
 */
function stepForward() {
  if (!simulationData) return;

  stopAnimation();

  if (currentStep < getTotalSteps()) {
    visualizeStep(currentStep);
    currentStep++;

    const progress = (currentStep / getTotalSteps()) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = 
      `Step ${currentStep} of ${getTotalSteps()}`;
  }
}

/**
 * Reset simulation
 */
function resetSimulation() {
  stopAnimation();
  currentStep = 0;
  drawInitialGrid();
  document.getElementById('progressFill').style.width = '0%';
  document.getElementById('progressText').textContent = 'Ready to simulate';
}

/**
 * Display path details
 */
function displayPathDetails() {
  const pathDetails = document.getElementById('pathDetails');
  
  let html = '';

  simulationData.robots.forEach((robotData, robotIndex) => {
    html += `
      <div style="margin-bottom: 1.5rem;">
        <h4 style="color: ${robotData.robotColor}; display: flex; align-items: center; gap: 0.5rem;">
          <i class="fas fa-robot"></i> ${robotData.robotName}
        </h4>
        <div style="font-size: 0.875rem; color: #666; margin-bottom: 0.75rem;">
          Steps: ${robotData.totalSteps} | Cleaned: ${robotData.cellsCleaned} cells
        </div>
    `;

    robotData.path.forEach((step, index) => {
      const isClean = step.action === 'clean';
      html += `
        <div class="path-step ${isClean ? 'clean' : ''}">
          <strong>Step ${index + 1}:</strong> 
          Move to (${step.row}, ${step.col})
          ${isClean ? ' <i class="fas fa-check-circle" style="color: #4CAF50;"></i> Clean' : ''}
        </div>
      `;
    });

    html += '</div>';
  });

  pathDetails.innerHTML = html;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', init);
