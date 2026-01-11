/**
 * Grid Creator - Interactive Grid Design
 */

let currentTool = 'obstacle';
let gridData = {
  rows: 12,
  cols: 20,
  obstacles: [],
  dirtCells: [],
  robots: []
};

const robotColors = [
  '#ff5252', // red
  '#00bcd4', // cyan
  '#ffeb3b', // yellow
  '#e91e63', // pink
  '#4caf50', // green
  '#ff9800', // orange
  '#9c27b0', // purple
  '#3f51b5'  // indigo
];

let nextRobotId = 1;
let isAddingRobot = false;

/**
 * Generate the grid table
 */
function generateGrid() {
  const rows = parseInt(document.getElementById('rows').value);
  const cols = parseInt(document.getElementById('cols').value);

  if (rows < 5 || rows > 30 || cols < 5 || cols > 30) {
    alert('Grid size must be between 5x5 and 30x30');
    return;
  }

  gridData.rows = rows;
  gridData.cols = cols;
  gridData.obstacles = [];
  gridData.dirtCells = [];
  gridData.robots = [];

  const container = document.getElementById('gridContainer');
  const table = document.createElement('table');
  table.className = 'grid-table';

  for (let i = 0; i < rows; i++) {
    const row = document.createElement('tr');
    for (let j = 0; j < cols; j++) {
      const cell = document.createElement('td');
      cell.className = 'grid-cell';
      cell.dataset.row = i;
      cell.dataset.col = j;
      cell.addEventListener('click', handleCellClick);
      row.appendChild(cell);
    }
    table.appendChild(row);
  }

  container.innerHTML = '';
  container.appendChild(table);

  updateCounts();
  updateRobotsList();
}

/**
 * Handle cell click based on selected tool
 */
function handleCellClick(e) {
  const row = parseInt(e.target.dataset.row);
  const col = parseInt(e.target.dataset.col);

  if (isAddingRobot) {
    addRobotAtPosition(row, col);
    return;
  }

  switch (currentTool) {
    case 'obstacle':
      toggleObstacle(row, col, e.target);
      break;
    case 'dirt':
      toggleDirt(row, col, e.target);
      break;
    case 'erase':
      eraseCell(row, col, e.target);
      break;
  }

  updateCounts();
}

/**
 * Toggle obstacle on cell
 */
function toggleObstacle(row, col, cell) {
  const index = gridData.obstacles.findIndex(
    obs => obs.row === row && obs.col === col
  );

  if (index !== -1) {
    gridData.obstacles.splice(index, 1);
    cell.classList.remove('obstacle');
  } else {
    // Remove dirt if exists
    removeDirt(row, col, cell);
    // Remove robot if exists
    removeRobot(row, col, cell);
    
    gridData.obstacles.push({ row, col });
    cell.classList.add('obstacle');
  }
}

/**
 * Toggle dirt on cell
 */
function toggleDirt(row, col, cell) {
  const index = gridData.dirtCells.findIndex(
    dirt => dirt.row === row && dirt.col === col
  );

  if (index !== -1) {
    gridData.dirtCells.splice(index, 1);
    cell.classList.remove('dirt');
  } else {
    // Can't place dirt on obstacle
    if (cell.classList.contains('obstacle')) return;
    // Can't place dirt on robot
    if (cell.classList.contains('robot')) return;

    gridData.dirtCells.push({ row, col });
    cell.classList.add('dirt');
  }
}

/**
 * Remove dirt from cell
 */
function removeDirt(row, col, cell) {
  const index = gridData.dirtCells.findIndex(
    dirt => dirt.row === row && dirt.col === col
  );
  if (index !== -1) {
    gridData.dirtCells.splice(index, 1);
    cell.classList.remove('dirt');
  }
}

/**
 * Remove robot from cell
 */
function removeRobot(row, col, cell) {
  const index = gridData.robots.findIndex(
    robot => robot.startPosition.row === row && robot.startPosition.col === col
  );
  if (index !== -1) {
    gridData.robots.splice(index, 1);
    cell.classList.remove('robot');
    // Remove marker
    const marker = cell.querySelector('.robot-marker');
    if (marker) marker.remove();
  }
}

/**
 * Erase everything from cell
 */
function eraseCell(row, col, cell) {
  // Remove obstacle
  const obsIndex = gridData.obstacles.findIndex(
    obs => obs.row === row && obs.col === col
  );
  if (obsIndex !== -1) {
    gridData.obstacles.splice(obsIndex, 1);
  }

  // Remove dirt
  removeDirt(row, col, cell);

  // Remove robot
  removeRobot(row, col, cell);

  cell.className = 'grid-cell';
}

/**
 * Select tool
 */
function selectTool(tool) {
  currentTool = tool;
  isAddingRobot = false;

  // Update UI
  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector(`[data-tool="${tool}"]`).classList.add('active');
}

/**
 * Enter robot adding mode
 */
function addRobotMode() {
  const robotName = document.getElementById('robotName').value.trim();
  
  if (!robotName) {
    alert('⚠️ Please enter a robot name first!');
    document.getElementById('robotName').focus();
    return;
  }

  // Only allow 1 robot
  if (gridData.robots.length >= 1) {
    alert('⚠️ Only 1 robot is allowed. Please remove the existing robot first.');
    return;
  }

  isAddingRobot = true;
  currentTool = 'robot';

  // Clear other tool selections
  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Add visual feedback to grid - make cells more obvious
  document.querySelectorAll('.grid-cell').forEach(cell => {
    if (!cell.classList.contains('obstacle') && !cell.classList.contains('robot')) {
      cell.style.cursor = 'crosshair';
      cell.style.border = '2px solid #2196F3';
    }
  });
  
  // Update the button to show active state
  const addBtn = document.getElementById('addRobotBtn');
  if (addBtn) {
    addBtn.style.background = '#4CAF50';
    addBtn.style.color = 'white';
    addBtn.innerHTML = '<i class="fas fa-hand-pointer fa-blink"></i> NOW CLICK A GRID CELL!';
    addBtn.disabled = true;
  }

  // Show a non-blocking notification
  showNotification(`👉 Click on any empty grid cell to place "${robotName}"`, 'info');
  
  console.log('🤖 Robot placement mode activated. Click on a grid cell.');
}

/**
 * Show notification banner
 */
function showNotification(message, type = 'info') {
  // Remove existing notification
  const existing = document.getElementById('notification-banner');
  if (existing) existing.remove();
  
  const banner = document.createElement('div');
  banner.id = 'notification-banner';
  banner.style.cssText = `
    position: fixed;
    top: 80px;
    left: 50%;
    transform: translateX(-50%);
    background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
    color: white;
    padding: 1rem 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    z-index: 10000;
    font-size: 1.1rem;
    font-weight: 600;
    animation: slideDown 0.3s ease;
  `;
  banner.textContent = message;
  document.body.appendChild(banner);
  
  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (banner.parentElement) {
      banner.style.animation = 'slideUp 0.3s ease';
      setTimeout(() => banner.remove(), 300);
    }
  }, 5000);
}

/**
 * Add robot at position
 */
function addRobotAtPosition(row, col) {
  const cell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
  
  // Check if cell is valid
  if (cell.classList.contains('obstacle')) {
    alert('❌ Cannot place robot on obstacle! Try another cell.');
    return; // Don't exit robot mode
  }

  if (cell.classList.contains('robot')) {
    alert('❌ A robot is already here! Try another cell.');
    return; // Don't exit robot mode
  }

  const robotName = document.getElementById('robotName').value.trim();
  const robotColor = robotColors[gridData.robots.length % robotColors.length];
  const robotId = `robot_${nextRobotId++}`;

  // Add robot to data
  gridData.robots.push({
    id: robotId,
    name: robotName,
    color: robotColor,
    startPosition: { row, col }
  });

  // Update UI
  cell.classList.add('robot');
  const marker = document.createElement('div');
  marker.className = 'robot-marker';
  marker.style.background = robotColor;
  cell.appendChild(marker);

  // Show success message
  showNotification(`✅ Robot "${robotName}" placed successfully!`, 'success');

  // Don't change the robot name anymore since only 1 robot is allowed
  // Disable the add robot button
  const addBtn = document.getElementById('addRobotBtn');
  if (addBtn) {
    addBtn.disabled = true;
    addBtn.style.opacity = '0.5';
    addBtn.innerHTML = '<i class="fas fa-check"></i> Robot Added (Max 1)';
  }
  
  isAddingRobot = false;
  resetAddRobotButton();
  updateRobotsList();
  updateCounts();
  
  console.log(`✅ Robot "${robotName}" placed at (${row}, ${col})`);
}

/**
 * Reset add robot button to normal state
 */
function resetAddRobotButton() {
  const addBtn = document.getElementById('addRobotBtn');
  if (addBtn) {
    addBtn.style.background = '';
    addBtn.style.color = '';
    addBtn.innerHTML = '<i class="fas fa-plus"></i> Add Robot';
    addBtn.disabled = false;
  }
  
  // Reset cursor and borders
  document.querySelectorAll('.grid-cell').forEach(cell => {
    cell.style.cursor = 'pointer';
    cell.style.border = '';
  });
  
  // Remove notification if exists
  const notification = document.getElementById('notification-banner');
  if (notification) notification.remove();
}

/**
 * Remove robot by ID
 */
function removeRobotById(robotId) {
  const robot = gridData.robots.find(r => r.id === robotId);
  if (!robot) return;

  const { row, col } = robot.startPosition;
  const cell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
  
  if (cell) {
    cell.classList.remove('robot');
    const marker = cell.querySelector('.robot-marker');
    if (marker) marker.remove();
  }

  const index = gridData.robots.findIndex(r => r.id === robotId);
  if (index !== -1) {
    gridData.robots.splice(index, 1);
  }

  // Re-enable the add robot button
  const addBtn = document.getElementById('addRobotBtn');
  if (addBtn) {
    addBtn.disabled = false;
    addBtn.style.opacity = '1';
    addBtn.innerHTML = '<i class="fas fa-plus"></i> Add Robot';
  }

  updateRobotsList();
  updateCounts();
}

/**
 * Update robots list display
 */
function updateRobotsList() {
  const robotsList = document.getElementById('robotsList');

  if (gridData.robots.length === 0) {
    robotsList.innerHTML = '<p class="text-muted" style="font-size: 0.875rem;">No robot added yet. Add 1 robot using the form below.</p>';
    return;
  }

  robotsList.innerHTML = `
    <div style="margin-bottom: 0.75rem; font-weight: 600; color: #2196F3;">
      <i class="fas fa-robot"></i> 1 Robot (Maximum)
    </div>
  ` + gridData.robots.map(robot => `
    <div class="robot-item" style="border-left-color: ${robot.color}">
      <div class="robot-item-info">
        <div class="robot-color-dot" style="background: ${robot.color}"></div>
        <span><strong>${robot.name}</strong> at (${robot.startPosition.row}, ${robot.startPosition.col})</span>
      </div>
      <button class="remove-robot" onclick="removeRobotById('${robot.id}')" title="Remove robot">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `).join('');
}

/**
 * Update counts
 */
function updateCounts() {
  document.getElementById('obstacleCount').textContent = gridData.obstacles.length;
  document.getElementById('dirtCount').textContent = gridData.dirtCells.length;
}

/**
 * Clear grid
 */
function clearGrid() {
  if (!confirm('Are you sure you want to clear the entire grid?')) {
    return;
  }

  gridData.obstacles = [];
  gridData.dirtCells = [];
  gridData.robots = [];

  document.querySelectorAll('.grid-cell').forEach(cell => {
    cell.className = 'grid-cell';
    const marker = cell.querySelector('.robot-marker');
    if (marker) marker.remove();
  });

  // Re-enable the add robot button
  const addBtn = document.getElementById('addRobotBtn');
  if (addBtn) {
    addBtn.disabled = false;
    addBtn.style.opacity = '1';
    addBtn.innerHTML = '<i class="fas fa-plus"></i> Add Robot';
  }

  updateCounts();
  updateRobotsList();
}

/**
 * Save grid to database
 */
async function saveGrid() {
  const name = document.getElementById('gridName').value.trim();

  if (!name) {
    alert('Please enter a grid name');
    return;
  }

  if (gridData.robots.length === 0) {
    alert('Please add at least one robot');
    return;
  }

  if (gridData.dirtCells.length === 0) {
    alert('Please add at least one dirt cell');
    return;
  }

  try {
    const response = await fetch('/grid', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name,
        rows: gridData.rows,
        cols: gridData.cols,
        obstacles: JSON.stringify(gridData.obstacles),
        dirtCells: JSON.stringify(gridData.dirtCells),
        robots: JSON.stringify(gridData.robots)
      })
    });

    const data = await response.json();

    if (data.success) {
      alert('Grid saved successfully!');
      window.location.href = `/grid/${data.gridId}/simulate`;
    } else {
      alert('Error saving grid: ' + data.message);
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Failed to save grid');
  }
}

// Initialize grid on page load
document.addEventListener('DOMContentLoaded', () => {
  generateGrid();
  selectTool('obstacle');
});
