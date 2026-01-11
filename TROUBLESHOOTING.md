# Troubleshooting Guide

## Common Error: "Cannot find module"

### Error Message:
```
Error: Cannot find module 'express'
  at Function.Module._resolveFilename (node:internal/modules/cjs/loader:1386)
```

### ✅ Solution:

This means the dependencies are not installed. Follow these steps:

#### Step 1: Navigate to Project Directory
```bash
cd robot-vacuum-ai
```

Make sure you're in the folder that contains `package.json`.

#### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages:
- express (web framework)
- mongoose (MongoDB driver)
- ejs (templating)
- body-parser, dotenv, morgan, etc.

**Wait for installation to complete** (may take 1-2 minutes)

#### Step 3: Verify Installation
```bash
# Check if node_modules folder was created
ls node_modules

# Or run the check script
node check.js
```

#### Step 4: Start the Application
```bash
npm start
```

---

## Full Setup Process (Step-by-Step)

### For Windows:

```cmd
# 1. Extract the downloaded file
# Right-click robot-vacuum-ai.zip → Extract All

# 2. Open Command Prompt
# Press Win + R, type "cmd", press Enter

# 3. Navigate to project folder
cd path\to\robot-vacuum-ai

# 4. Install dependencies
npm install

# 5. Start MongoDB (in a separate terminal)
net start MongoDB

# 6. Run the application
npm start

# 7. Open browser
# Go to: http://localhost:3000
```

### For Mac/Linux:

```bash
# 1. Extract the downloaded file
unzip robot-vacuum-ai.zip
# OR
tar -xzf robot-vacuum-ai.tar.gz

# 2. Navigate to project folder
cd robot-vacuum-ai

# 3. Install dependencies
npm install

# 4. Start MongoDB (in a separate terminal)
# Mac:
brew services start mongodb-community

# Linux:
sudo systemctl start mongod

# 5. Run the application
npm start

# 6. Open browser
# Go to: http://localhost:3000
```

---

## Other Common Issues

### Issue 1: "npm: command not found"

**Cause:** Node.js/npm is not installed

**Solution:**
1. Download Node.js from: https://nodejs.org/
2. Install it (this includes npm)
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

---

### Issue 2: "MongoDB connection failed"

**Error:**
```
MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017
```

**Cause:** MongoDB is not running

**Solution:**

#### Windows:
```cmd
net start MongoDB
```

If that doesn't work:
```cmd
# Find MongoDB installation
"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe" --dbpath "C:\data\db"
```

#### Mac:
```bash
brew services start mongodb-community
```

Or:
```bash
mongod --config /usr/local/etc/mongod.conf
```

#### Linux:
```bash
sudo systemctl start mongod
sudo systemctl enable mongod  # Start on boot
```

**Verify MongoDB is running:**
```bash
# Should connect without errors
mongosh
# Or older versions:
mongo
```

---

### Issue 3: "Port 3000 already in use"

**Error:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**

#### Option 1: Kill the process using port 3000
```bash
# Find process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# Mac/Linux:
lsof -i :3000
kill -9 <PID>
```

#### Option 2: Change the port
Edit `.env` file:
```
PORT=3001
```

Then access at: http://localhost:3001

---

### Issue 4: "Cannot GET /"

**Cause:** Server started but routes not working

**Solution:**
1. Check console for errors
2. Verify all files extracted properly
3. Try reinstalling:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

---

### Issue 5: Grid/Robot not saving

**Symptoms:** 
- Click "Save Grid" but nothing happens
- No error message shown

**Solution:**

1. **Check Browser Console** (Press F12):
   - Look for JavaScript errors
   - Check Network tab for failed requests

2. **Verify MongoDB is running:**
   ```bash
   # Check MongoDB status
   mongosh
   ```

3. **Check server console** for error messages

4. **Common issues:**
   - MongoDB not connected → Start MongoDB
   - No robots added → Add at least 1 robot
   - No dirt cells → Add at least 1 dirt cell

---

### Issue 6: "Module not found" after npm install

**Solution:**

Try clearing npm cache:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

### Issue 7: Blank page or CSS not loading

**Cause:** Static files not serving properly

**Solution:**

1. Check if `public` folder exists with `css` and `js` subfolders
2. Clear browser cache (Ctrl + Shift + R)
3. Check server console for 404 errors
4. Verify file permissions:
   ```bash
   chmod -R 755 public
   ```

---

## Pre-flight Check Script

Use the included check script to diagnose issues:

```bash
node check.js
```

This will verify:
- ✓ Node.js version (need v14+)
- ✓ Dependencies installed
- ✓ MongoDB running
- ✓ Project structure intact
- ✓ Configuration files present

---

## System Requirements

### Minimum Requirements:
- **Node.js:** v14.0.0 or higher
- **MongoDB:** v4.4 or higher
- **RAM:** 512 MB available
- **Disk Space:** 100 MB
- **OS:** Windows 10, macOS 10.14+, or Linux

### Recommended:
- **Node.js:** v18 LTS or higher
- **MongoDB:** v6.0 or higher
- **RAM:** 2 GB available
- **Modern browser:** Chrome, Firefox, Safari, Edge

---

## Verification Checklist

Before running `npm start`, verify:

- [ ] Node.js installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] In correct directory (has `package.json`)
- [ ] Dependencies installed (`ls node_modules` shows folders)
- [ ] MongoDB installed
- [ ] MongoDB running (can connect with `mongosh`)
- [ ] Port 3000 available (or changed in `.env`)

---

## Still Having Issues?

### Get More Help:

1. **Run diagnostic script:**
   ```bash
   node check.js
   ```

2. **Check detailed logs:**
   ```bash
   npm start
   # Watch for error messages in console
   ```

3. **Verify file structure:**
   ```bash
   ls -la
   # Should see: src/, views/, public/, server.js, package.json
   ```

4. **Test MongoDB connection:**
   ```bash
   mongosh
   show dbs
   ```

5. **Check Node version compatibility:**
   ```bash
   node --version  # Should be v14+
   npm --version   # Should be v6+
   ```

---

## Clean Reinstall

If all else fails, start fresh:

```bash
# 1. Delete everything
cd ..
rm -rf robot-vacuum-ai

# 2. Re-extract the archive
unzip robot-vacuum-ai.zip

# 3. Fresh install
cd robot-vacuum-ai
npm install

# 4. Start fresh database (optional)
mongosh
use robot-vacuum-ai
db.dropDatabase()
exit

# 5. Run the app
npm start
```

---

## Quick Command Reference

```bash
# Install dependencies
npm install

# Start server (production)
npm start

# Start server (development with auto-reload)
npm run dev

# Load sample data
npm run seed

# Run diagnostics
node check.js

# Start MongoDB
# Windows: net start MongoDB
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Stop MongoDB
# Windows: net stop MongoDB
# Mac: brew services stop mongodb-community
# Linux: sudo systemctl stop mongod
```

---

## Success Indicators

When everything is working correctly, you should see:

```
==================================================
🤖 Robot Vacuum Cleaner AI - A* Algorithm
==================================================
✓ MongoDB Connected Successfully
✓ Server running on http://localhost:3000
✓ Environment: development
==================================================
```

Then open your browser to http://localhost:3000 and you should see the homepage!

---

## Contact & Support

If you continue experiencing issues:

1. Check this troubleshooting guide first
2. Read README.md for detailed setup
3. Review QUICKSTART.md for step-by-step instructions
4. Check the code comments in `server.js` and `src/` folder

**Most common issue:** Forgetting to run `npm install` before `npm start`! 😊
