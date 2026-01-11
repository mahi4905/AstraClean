/**
 * Database Seeder
 * Creates sample grids for testing
 */

const mongoose = require('mongoose');
require('dotenv').config();

const Grid = require('../models/Grid');

const sampleGrids = [
  {
    name: 'Simple Test Grid',
    rows: 10,
    cols: 10,
    obstacles: [
      { row: 2, col: 3 },
      { row: 2, col: 4 },
      { row: 2, col: 5 },
      { row: 5, col: 5 },
      { row: 6, col: 5 },
      { row: 7, col: 5 }
    ],
    dirtCells: [
      { row: 1, col: 1 },
      { row: 1, col: 8 },
      { row: 8, col: 1 },
      { row: 8, col: 8 },
      { row: 5, col: 2 }
    ],
    robots: [
      {
        id: 'robot_1',
        name: 'Cleaner Bot',
        color: '#ff5252',
        startPosition: { row: 0, col: 0 }
      }
    ]
  },
  {
    name: 'Multi-Robot Office',
    rows: 15,
    cols: 20,
    obstacles: [
      // Walls
      { row: 5, col: 5 }, { row: 5, col: 6 }, { row: 5, col: 7 },
      { row: 5, col: 8 }, { row: 5, col: 9 },
      { row: 10, col: 10 }, { row: 10, col: 11 }, { row: 10, col: 12 },
      // Furniture
      { row: 3, col: 15 }, { row: 4, col: 15 },
      { row: 12, col: 3 }, { row: 12, col: 4 }
    ],
    dirtCells: [
      { row: 2, col: 2 }, { row: 2, col: 18 },
      { row: 7, col: 3 }, { row: 7, col: 12 },
      { row: 13, col: 8 }, { row: 13, col: 15 },
      { row: 4, col: 10 }, { row: 8, col: 16 },
      { row: 11, col: 6 }, { row: 6, col: 14 }
    ],
    robots: [
      {
        id: 'robot_1',
        name: 'Red Bot',
        color: '#ff5252',
        startPosition: { row: 0, col: 0 }
      },
      {
        id: 'robot_2',
        name: 'Blue Bot',
        color: '#2196F3',
        startPosition: { row: 14, col: 19 }
      }
    ]
  },
  {
    name: 'Complex Maze',
    rows: 12,
    cols: 20,
    obstacles: [
      // Create maze-like structure
      { row: 1, col: 5 }, { row: 2, col: 5 }, { row: 3, col: 5 },
      { row: 5, col: 3 }, { row: 5, col: 4 }, { row: 5, col: 5 },
      { row: 5, col: 6 }, { row: 5, col: 7 },
      { row: 7, col: 10 }, { row: 8, col: 10 }, { row: 9, col: 10 },
      { row: 3, col: 15 }, { row: 4, col: 15 }, { row: 5, col: 15 },
      { row: 6, col: 15 }, { row: 7, col: 15 }
    ],
    dirtCells: [
      { row: 1, col: 1 }, { row: 1, col: 18 },
      { row: 6, col: 2 }, { row: 6, col: 8 },
      { row: 10, col: 5 }, { row: 10, col: 12 },
      { row: 3, col: 10 }, { row: 8, col: 17 }
    ],
    robots: [
      {
        id: 'robot_1',
        name: 'Explorer',
        color: '#ff5252',
        startPosition: { row: 0, col: 0 }
      }
    ]
  },
  {
    name: 'Large Warehouse',
    rows: 20,
    cols: 30,
    obstacles: [
      // Shelving units
      { row: 3, col: 8 }, { row: 3, col: 9 }, { row: 3, col: 10 },
      { row: 4, col: 8 }, { row: 4, col: 9 }, { row: 4, col: 10 },
      { row: 8, col: 8 }, { row: 8, col: 9 }, { row: 8, col: 10 },
      { row: 9, col: 8 }, { row: 9, col: 9 }, { row: 9, col: 10 },
      { row: 3, col: 20 }, { row: 3, col: 21 }, { row: 3, col: 22 },
      { row: 4, col: 20 }, { row: 4, col: 21 }, { row: 4, col: 22 },
      { row: 15, col: 15 }, { row: 15, col: 16 }, { row: 15, col: 17 },
      { row: 16, col: 15 }, { row: 16, col: 16 }, { row: 16, col: 17 }
    ],
    dirtCells: [
      { row: 1, col: 2 }, { row: 1, col: 28 },
      { row: 5, col: 5 }, { row: 5, col: 15 }, { row: 5, col: 25 },
      { row: 10, col: 3 }, { row: 10, col: 12 }, { row: 10, col: 27 },
      { row: 15, col: 5 }, { row: 15, col: 10 }, { row: 15, col: 25 },
      { row: 18, col: 8 }, { row: 18, col: 20 }
    ],
    robots: [
      {
        id: 'robot_1',
        name: 'Red Cleaner',
        color: '#ff5252',
        startPosition: { row: 0, col: 0 }
      },
      {
        id: 'robot_2',
        name: 'Blue Cleaner',
        color: '#2196F3',
        startPosition: { row: 0, col: 29 }
      },
      {
        id: 'robot_3',
        name: 'Yellow Cleaner',
        color: '#ffeb3b',
        startPosition: { row: 19, col: 0 }
      }
    ]
  }
];

async function seed() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✓ Connected to MongoDB');

    // Clear existing data
    await Grid.deleteMany({});
    console.log('✓ Cleared existing grids');

    // Insert sample grids
    const inserted = await Grid.insertMany(sampleGrids);
    console.log(`✓ Inserted ${inserted.length} sample grids`);

    console.log('\nSample Grids:');
    inserted.forEach(grid => {
      console.log(`  - ${grid.name} (${grid.rows}x${grid.cols})`);
      console.log(`    Obstacles: ${grid.obstacles.length}`);
      console.log(`    Dirt: ${grid.dirtCells.length}`);
      console.log(`    Robots: ${grid.robots.length}`);
      console.log(`    ID: ${grid._id}\n`);
    });

    console.log('✓ Seeding completed successfully!');
    console.log('\nYou can now run: npm start');
    
  } catch (error) {
    console.error('✗ Seeding failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('✓ Database connection closed');
  }
}

seed();
