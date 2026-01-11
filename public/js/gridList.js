/**
 * Grid List - Preview and Management
 */

/**
 * Draw grid preview on canvas
 */
function drawGridPreview(gridId, rows, cols, obstacles, dirtCells, robots) {
  const canvas = document.getElementById(`preview-${gridId}`);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const cellWidth = canvas.width / cols;
  const cellHeight = canvas.height / rows;

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw grid background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw obstacles
  ctx.fillStyle = '#5a6c7d';
  obstacles.forEach(obs => {
    ctx.fillRect(
      obs.col * cellWidth,
      obs.row * cellHeight,
      cellWidth,
      cellHeight
    );
  });

  // Draw dirt
  ctx.fillStyle = '#4CAF50';
  dirtCells.forEach(dirt => {
    const x = dirt.col * cellWidth + cellWidth / 2;
    const y = dirt.row * cellHeight + cellHeight / 2;
    const radius = Math.min(cellWidth, cellHeight) / 4;
    
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  });

  // Draw robots
  robots.forEach(robot => {
    const x = robot.startPosition.col * cellWidth + cellWidth / 2;
    const y = robot.startPosition.row * cellHeight + cellHeight / 2;
    const radius = Math.min(cellWidth, cellHeight) / 3;
    
    ctx.fillStyle = robot.color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Border
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Draw grid lines
  ctx.strokeStyle = '#e0e0e0';
  ctx.lineWidth = 0.5;
  
  for (let i = 0; i <= rows; i++) {
    ctx.beginPath();
    ctx.moveTo(0, i * cellHeight);
    ctx.lineTo(canvas.width, i * cellHeight);
    ctx.stroke();
  }
  
  for (let j = 0; j <= cols; j++) {
    ctx.beginPath();
    ctx.moveTo(j * cellWidth, 0);
    ctx.lineTo(j * cellWidth, canvas.height);
    ctx.stroke();
  }
}

/**
 * Delete grid
 */
async function deleteGrid(gridId) {
  if (!confirm('Are you sure you want to delete this grid?')) {
    return;
  }

  try {
    const response = await fetch(`/grid/${gridId}`, {
      method: 'DELETE'
    });

    const data = await response.json();

    if (data.success) {
      window.location.reload();
    } else {
      alert('Failed to delete grid: ' + data.message);
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Failed to delete grid');
  }
}
