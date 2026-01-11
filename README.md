# Robot Vacuum Cleaner AI - A* Search Algorithm

A comprehensive AI project implementing the A* (A-star) search algorithm for intelligent robot vacuum cleaner path planning in a 2D grid environment.

## 🎯 Project Overview

This project demonstrates the practical application of the A* heuristic search algorithm in solving real-world pathfinding problems. The system simulates one or multiple robot vacuum cleaners navigating a grid world to efficiently clean all dirty cells while avoiding obstacles.

### Key Features

- ✅ **A* Search Algorithm** - Optimal pathfinding with Manhattan distance heuristic
- ✅ **Multi-Robot Support** - Coordinate multiple vacuum cleaners simultaneously
- ✅ **Interactive Grid Designer** - Visual tool to create custom environments
- ✅ **Real-time Visualization** - Animated simulation of robot movements and cleaning
- ✅ **MERN Stack** - Node.js + Express + MongoDB + EJS templates
- ✅ **Performance Analytics** - Detailed statistics on steps, time, and efficiency

## 🏗️ Architecture

### Technology Stack

- **Backend**: Node.js + Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Frontend**: EJS Templates (Server-side rendering)
- **Styling**: Custom CSS3 with modern design
- **Algorithm**: A* Search with Priority Queue

### Project Structure

```
robot-vacuum-ai/
├── server.js                 # Main application entry point
├── package.json              # Dependencies and scripts
├── .env                      # Environment configuration
│
├── src/
│   ├── models/              # MongoDB schemas
│   │   ├── Grid.js          # Grid configuration model
│   │   └── Simulation.js    # Simulation results model
│   │
│   ├── controllers/         # Business logic
│   │   ├── gridController.js
│   │   └── simulationController.js
│   │
│   ├── routes/              # API routes
│   │   ├── gridRoutes.js
│   │   └── simulationRoutes.js
│   │
│   ├── algorithms/          # Core A* implementation
│   │   ├── astar.js         # A* search algorithm
│   │   └── multiRobot.js    # Multi-robot coordinator
│   │
│   └── utils/               # Helper functions
│
├── views/                   # EJS templates
│   ├── partials/            # Reusable components
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── grids/               # Grid management views
│   │   ├── index.ejs        # List all grids
│   │   ├── create.ejs       # Create new grid
│   │   └── show.ejs         # View grid details
│   └── simulator/           # Simulation views
│       └── index.ejs        # Main simulator interface
│
└── public/                  # Static assets
    ├── css/
    │   └── style.css        # Main stylesheet
    └── js/
        ├── main.js          # Common utilities
        ├── gridCreator.js   # Grid design tool
        ├── simulator.js     # Simulation visualization
        └── gridList.js      # Grid management
```

## 🧠 A* Algorithm Explanation

### Algorithm Overview

A* (A-star) is an informed search algorithm that finds the optimal path from a start node to a goal node. It uses a heuristic function to guide the search.

### Formula

```
f(n) = g(n) + h(n)
```

Where:
- **f(n)**: Total estimated cost of path through node n
- **g(n)**: Actual cost from start to node n (number of moves)
- **h(n)**: Heuristic estimate from n to goal (Manhattan distance)

### Manhattan Distance Heuristic

```
h(n) = |x₁ - x₂| + |y₁ - y₂|
```

Manhattan distance is **admissible** (never overestimates) for grid movement, ensuring optimal path.

### Implementation Details

1. **Priority Queue**: Nodes are explored in order of lowest f(n) value
2. **Closed Set**: Tracks visited nodes to avoid reprocessing
3. **Open Set**: Contains nodes to be evaluated
4. **Path Reconstruction**: Backtrack from goal to start using parent pointers

### Vacuum-Specific Strategy

1. Find nearest dirty cell using Manhattan distance
2. Use A* to compute optimal path to that cell
3. Navigate and clean the cell
4. Repeat until all dirt is cleaned

### Multi-Robot Coordination

When multiple robots are present:
1. **Dirt Assignment**: Use nearest-neighbor to assign dirt to robots
2. **Independent Planning**: Each robot plans its own A* path
3. **Parallel Execution**: Robots clean simultaneously
4. **Aggregate Results**: Combine statistics from all robots

## 📦 Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd robot-vacuum-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   
   Create a `.env` file:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/robot-vacuum-ai
   NODE_ENV=development
   ```

4. **Start MongoDB**
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

5. **Run the application**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

6. **Access the application**
   
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## 🎮 Usage Guide

### Creating a Grid

1. Click **"Create New Grid"** from the homepage
2. Set grid dimensions (5-30 rows/cols)
3. Click **"Generate Grid"**
4. Use tools to design your environment:
   - **Obstacle Tool**: Place walls/obstacles
   - **Dirt Tool**: Add dirty cells
   - **Robot Tool**: Place vacuum cleaners
   - **Erase Tool**: Remove elements

5. Add robots:
   - Enter robot name
   - Click "Add Robot"
   - Click on grid cell to place robot
   - Add up to 8 robots

6. Click **"Save Grid"** when complete

### Running a Simulation

1. From grid list, click **"Simulate"** on any grid
2. Review grid information and robot positions
3. Click **"Run Simulation"** to execute A* algorithm
4. Watch the animated visualization:
   - Robots move along optimal paths
   - Dirt cells are cleaned
   - Statistics update in real-time

5. Use controls:
   - **Step Forward**: Manual step-by-step execution
   - **Speed Control**: Adjust animation speed
   - **Reset**: Return to initial state

### Viewing Results

- **Statistics Panel**: Shows total steps, cells cleaned, execution time
- **Path Details Panel**: Lists every movement for each robot
- **Visual Feedback**: Color-coded paths and robot markers

## 🔬 Algorithm Analysis

### Complexity

- **Time Complexity**: O(b^d) where b is branching factor, d is depth
- **Space Complexity**: O(b^d) for storing nodes
- **Optimality**: Guaranteed with admissible heuristic
- **Completeness**: Yes, finds solution if one exists

### Heuristic Properties

- **Admissible**: Manhattan distance never overestimates
- **Consistent**: h(n) ≤ c(n,n') + h(n') for all neighbors
- **Informative**: Guides search toward goal efficiently

### Performance Metrics

The system tracks:
- Total steps taken by all robots
- Number of cells cleaned
- Algorithm execution time (milliseconds)
- Path length (number of cells in path)
- Success rate (all dirt cleaned)

## 📊 API Reference

### Grid APIs

```http
GET    /grid              # List all grids
GET    /grid/create       # Show create form
POST   /grid              # Create new grid
GET    /grid/:id          # View grid details
PUT    /grid/:id          # Update grid
DELETE /grid/:id          # Delete grid
GET    /grid/:id/simulate # Open simulator
```

### Simulation APIs

```http
POST   /api/simulation/run             # Run A* simulation
GET    /api/simulation/history/:gridId # Get simulation history
GET    /api/simulation/:id             # Get simulation details
DELETE /api/simulation/:id             # Delete simulation
```

### Request/Response Examples

**Run Simulation:**

```javascript
// Request
POST /api/simulation/run
Content-Type: application/json

{
  "gridId": "507f1f77bcf86cd799439011"
}

// Response
{
  "success": true,
  "simulation": {
    "id": "507f1f77bcf86cd799439012",
    "robots": [...],
    "totalSteps": 45,
    "totalCellsCleaned": 10,
    "totalExecutionTime": 123,
    "algorithmUsed": "A*"
  }
}
```

## 🧪 Testing

### Manual Testing Scenarios

1. **Single Robot - Simple Grid**
   - 10x10 grid with few obstacles
   - 5 dirt cells scattered
   - Verify optimal path selection

2. **Multiple Robots**
   - 15x20 grid with moderate obstacles
   - 20 dirt cells
   - 3-4 robots
   - Verify dirt distribution

3. **Complex Environment**
   - 20x30 grid with many obstacles
   - Dirt in hard-to-reach areas
   - Test pathfinding around obstacles

4. **Edge Cases**
   - No path to some dirt (isolated by obstacles)
   - All dirt in corners
   - Single dirt cell with multiple robots

## 🎓 Educational Value

### Learning Objectives

This project helps understand:

1. **Heuristic Search Algorithms**
   - How heuristics guide search
   - Trade-offs between optimality and speed
   - Admissibility and consistency

2. **Data Structures**
   - Priority queues for efficient node selection
   - Hash sets for fast lookups
   - Graph representation

3. **Algorithm Design**
   - Problem decomposition
   - Optimization strategies
   - Multi-agent coordination

4. **Software Engineering**
   - MVC architecture
   - RESTful API design
   - Database modeling
   - Real-time visualization

### Extension Ideas

- Compare A* with Dijkstra, BFS, Greedy Best-First
- Implement alternative heuristics (Euclidean, Chebyshev)
- Add battery constraints (robots must recharge)
- Implement dirt regeneration (continuous cleaning)
- Add communication between robots
- Optimize dirt assignment algorithm

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error**
```
Solution: Ensure MongoDB is running
- Windows: net start MongoDB
- Mac/Linux: sudo systemctl start mongod
```

**Port Already in Use**
```
Solution: Change PORT in .env or kill process on port 3000
- Find process: lsof -i :3000
- Kill: kill -9 <PID>
```

**Dependencies Not Installing**
```
Solution: Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📝 License

This project is created for educational purposes as part of an AI course on heuristic search algorithms.

## 👨‍💻 Author

Created as a college AI project demonstrating practical implementation of A* search algorithm.

## 🙏 Acknowledgments

- A* algorithm introduced by Peter Hart, Nils Nilsson, and Bertram Raphael (1968)
- Inspired by real-world robotic vacuum cleaners (Roomba, etc.)
- Built for educational purposes to understand AI search algorithms

## 📚 References

1. Russell, S., & Norvig, P. (2020). Artificial Intelligence: A Modern Approach
2. Nilsson, N. J. (1998). Artificial Intelligence: A New Synthesis
3. Hart, P. E., Nilsson, N. J., & Raphael, B. (1968). A Formal Basis for the Heuristic Determination of Minimum Cost Paths

---

**Note**: This is an academic project focused on clarity and correctness of the A* algorithm implementation rather than production-grade features.
