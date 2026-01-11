#!/usr/bin/env node

/**
 * Pre-flight Check Script
 * Checks if all dependencies and requirements are met
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔍 Robot Vacuum AI - Pre-flight Check\n');
console.log('='.repeat(50));

let hasErrors = false;

// Check 1: Node.js version
console.log('\n1. Checking Node.js version...');
try {
  const nodeVersion = process.version;
  const majorVersion = parseInt(nodeVersion.split('.')[0].substring(1));
  
  if (majorVersion >= 14) {
    console.log(`   ✓ Node.js ${nodeVersion} (OK)`);
  } else {
    console.log(`   ✗ Node.js ${nodeVersion} (Need v14 or higher)`);
    hasErrors = true;
  }
} catch (err) {
  console.log('   ✗ Could not check Node.js version');
  hasErrors = true;
}

// Check 2: package.json exists
console.log('\n2. Checking package.json...');
if (fs.existsSync('package.json')) {
  console.log('   ✓ package.json found');
} else {
  console.log('   ✗ package.json not found');
  console.log('   Make sure you are in the project root directory');
  hasErrors = true;
}

// Check 3: node_modules exists
console.log('\n3. Checking dependencies...');
if (fs.existsSync('node_modules')) {
  console.log('   ✓ node_modules folder exists');
  
  // Check key dependencies
  const requiredModules = ['express', 'mongoose', 'ejs', 'dotenv'];
  const missingModules = [];
  
  requiredModules.forEach(mod => {
    if (!fs.existsSync(path.join('node_modules', mod))) {
      missingModules.push(mod);
    }
  });
  
  if (missingModules.length > 0) {
    console.log(`   ✗ Missing modules: ${missingModules.join(', ')}`);
    console.log('   Run: npm install');
    hasErrors = true;
  } else {
    console.log('   ✓ All required modules installed');
  }
} else {
  console.log('   ✗ node_modules not found');
  console.log('   Run: npm install');
  hasErrors = true;
}

// Check 4: .env file
console.log('\n4. Checking configuration...');
if (fs.existsSync('.env')) {
  console.log('   ✓ .env file exists');
} else {
  console.log('   ⚠ .env file not found (using defaults)');
}

// Check 5: MongoDB connection (basic check)
console.log('\n5. Checking MongoDB...');
try {
  // Try to connect to default MongoDB port
  const net = require('net');
  const socket = new net.Socket();
  
  socket.setTimeout(2000);
  
  socket.on('connect', () => {
    console.log('   ✓ MongoDB appears to be running on localhost:27017');
    socket.destroy();
  });
  
  socket.on('timeout', () => {
    console.log('   ✗ Cannot connect to MongoDB on localhost:27017');
    console.log('   Start MongoDB with:');
    console.log('   - Windows: net start MongoDB');
    console.log('   - Mac: brew services start mongodb-community');
    console.log('   - Linux: sudo systemctl start mongod');
    socket.destroy();
    hasErrors = true;
  });
  
  socket.on('error', () => {
    console.log('   ✗ MongoDB is not running');
    console.log('   Start MongoDB first before running the application');
    hasErrors = true;
  });
  
  socket.connect(27017, 'localhost');
} catch (err) {
  console.log('   ⚠ Could not check MongoDB status');
}

// Check 6: Project structure
console.log('\n6. Checking project structure...');
const requiredDirs = ['src', 'views', 'public'];
const missingDirs = [];

requiredDirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    missingDirs.push(dir);
  }
});

if (missingDirs.length > 0) {
  console.log(`   ✗ Missing directories: ${missingDirs.join(', ')}`);
  hasErrors = true;
} else {
  console.log('   ✓ All required directories exist');
}

// Summary
console.log('\n' + '='.repeat(50));
if (hasErrors) {
  console.log('\n❌ Pre-flight check FAILED');
  console.log('\nPlease fix the issues above before running the application.\n');
  process.exit(1);
} else {
  console.log('\n✅ Pre-flight check PASSED');
  console.log('\nYou can now run: npm start\n');
  process.exit(0);
}
