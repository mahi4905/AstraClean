# Quick Start Guide

Get the Robot Vacuum AI project running in 5 minutes!

## Prerequisites Check

Before starting, ensure you have:

```bash
# Check Node.js (need v14+)
node --version

# Check npm
npm --version

# Check MongoDB (need v4.4+)
mongod --version
```

If any are missing, install them first:
- **Node.js**: https://nodejs.org/
- **MongoDB**: https://www.mongodb.com/try/download/community

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install:
- express (web framework)
- mongoose (MongoDB ODM)
- ejs (templating engine)
- body-parser, method-override (middleware)
- dotenv (environment variables)
- morgan (logging)

### 2. Start MongoDB

**Windows:**
```bash
net start MongoDB
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
sudo systemctl enable mongod  # Start on boot
```

### 3. Configure Environment

The `.env` file is already configured with defaults:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/robot-vacuum-ai
NODE_ENV=development
```

**Note**: If MongoDB is on a different host/port, update MONGODB_URI

### 4. (Optional) Seed Sample Data

Load pre-configured sample grids:

```bash
npm run seed
```

This creates 4 sample grids:
- Simple Test Grid (10x10, 1 robot)
- Multi-Robot Office (15x20, 2 robots)
- Complex Maze (12x20, 1 robot)
- Large Warehouse (20x30, 3 robots)

### 5. Start the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

You should see:
```
==================================================
🤖 Robot Vacuum Cleaner AI - A* Algorithm
==================================================
✓ Server running on http://localhost:3000
✓ Environment: development
==================================================
```

### 6. Open Your Browser

Navigate to: **http://localhost:3000**

## First Steps

### Create Your First Grid

1. Click **"Create New Grid"**
2. Set dimensions (try 12x20)
3. Click **"Generate Grid"**
4. Use tools to design:
   - **Obstacle Tool**: Click cells to add walls
   - **Dirt Tool**: Add dirt to clean
   - **Robot Tool**: 
     - Enter robot name (e.g., "Cleaner 1")
     - Click "Add Robot"
     - Click a cell to place it
5. Add at least 1 robot and some dirt
6. Click **"Save Grid"**

### Run Your First Simulation

1. You'll be redirected to the simulator
2. Review the grid layout in the center
3. Click **"Run Simulation"**
4. Watch the animation:
   - Robot moves along optimal A* path
   - Dirt gets cleaned
   - Statistics update in real-time

### Understanding the Results

**Left Panel - Statistics:**
- Total Steps: Number of moves made
- Cells Cleaned: How many dirt cells cleaned
- Execution Time: Algorithm computation time (ms)

**Right Panel - Path Details:**
- Step-by-step list of robot movements
- Shows exact coordinates and actions

**Center - Visualization:**
- Live animation of robot movement
- Color-coded paths
- Progress bar

## Testing the A* Algorithm

### Test Case 1: Simple Path

Create a grid with:
- One robot at (0,0)
- One dirt at (5,5)
- No obstacles

**Expected**: Straight diagonal path (10 moves via Manhattan)

### Test Case 2: Obstacle Avoidance

Create a grid with:
- Robot at (0,0)
- Dirt at (5,5)
- Wall from (2,0) to (2,10)

**Expected**: Robot navigates around wall

### Test Case 3: Multiple Robots

Create a grid with:
- 3 robots in different corners
- 10+ scattered dirt cells

**Expected**: Dirt distributed among robots, all work in parallel

## Troubleshooting

### Port 3000 Already in Use

```bash
# Option 1: Kill process using port 3000
lsof -i :3000
kill -9 <PID>

# Option 2: Change port in .env
PORT=3001
```

### MongoDB Connection Failed

```bash
# Check if MongoDB is running
# Windows
sc query MongoDB

# macOS/Linux
systemctl status mongod

# If not running, start it (see Step 2 above)
```

### Missing Dependencies

```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Can't Save Grid

Check browser console (F12) for errors. Common issues:
- MongoDB not connected
- Invalid grid data (no robots/dirt)
- Network error

## Project Structure Overview

```
robot-vacuum-ai/
├── server.js              # Main entry point
├── src/
│   ├── algorithms/        # A* implementation ⭐
│   ├── models/           # MongoDB schemas
│   ├── controllers/      # Route handlers
│   └── routes/           # API endpoints
├── views/                # EJS templates
├── public/               # CSS, JS, images
└── README.md            # Full documentation
```

## Key Files to Explore

**A* Algorithm Implementation:**
```
src/algorithms/astar.js        # Core A* search
src/algorithms/multiRobot.js   # Multi-robot coordinator
```

**Frontend Visualization:**
```
public/js/simulator.js         # Canvas drawing & animation
public/js/gridCreator.js       # Interactive grid designer
```

**Backend Logic:**
```
src/controllers/simulationController.js  # Runs simulations
```

## Next Steps

1. **Read the Documentation:**
   - `README.md` - Full project overview
   - `ALGORITHM.md` - Deep dive into A*

2. **Experiment:**
   - Try different grid sizes
   - Add more robots
   - Create complex mazes

3. **Extend the Project:**
   - Compare with other algorithms (BFS, Dijkstra)
   - Add battery constraints
   - Implement learning-based improvements

## API Endpoints Reference

### Grids
```
GET    /grid              # List all grids
POST   /grid              # Create grid
GET    /grid/:id/simulate # Run simulator
DELETE /grid/:id          # Delete grid
```

### Simulations
```
POST   /api/simulation/run             # Execute A*
GET    /api/simulation/history/:gridId # View history
```

## Support

For issues or questions:
1. Check `README.md` for detailed explanations
2. Review `ALGORITHM.md` for A* specifics
3. Examine code comments in `src/algorithms/astar.js`

## Success Checklist

- [ ] MongoDB running
- [ ] Dependencies installed
- [ ] Server started successfully
- [ ] Can access http://localhost:3000
- [ ] Created first grid
- [ ] Ran first simulation
- [ ] Understood A* algorithm output

---

**Congratulations!** 🎉 You now have a working AI pathfinding system using the A* algorithm!

The project demonstrates:
- Heuristic search algorithms
- Graph traversal
- Multi-agent systems
- Real-time visualization
- MERN stack architecture

Happy coding! 🤖✨
