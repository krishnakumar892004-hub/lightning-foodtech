// server.js
// -----------------------------------------------------------
// Lightning FoodTech — Backend Entry Point
// Thanjavur Food Shop Directory API
//
// This file:
//   1. Sets up the Express app
//   2. Enables CORS so the frontend (a different port) can call it
//   3. Wires up the /api/shops and /api/foods routes
//   4. Starts the server
// -----------------------------------------------------------

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const shopRoutes = require('./routes/shops');
const foodRoutes = require('./routes/foods');

const app = express();
const PORT = process.env.PORT || 5000;

// ----- Middleware -----
app.use(cors());              // allow the frontend to call this API
app.use(express.json());      // parse JSON request bodies

// (Optional) serve the frontend directly from the backend too,
// so the whole site can run from ONE server on ONE port if you want.
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ----- API Routes -----
app.use('/api/shops', shopRoutes);
app.use('/api/foods', foodRoutes);

// Simple health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ success: true, message: 'Lightning FoodTech API is running ⚡' });
});

// Fallback: if someone hits a route that isn't part of the API,
// send them the frontend's index.html (nice for direct-served mode).
app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

// ----- 404 handler for unknown API routes -----
app.use('/api', (req, res) => {
    res.status(404).json({ success: false, message: 'API route not found' });
});

app.listen(PORT, () => {
    console.log(`⚡ Lightning FoodTech server running at http://localhost:${PORT}`);
    console.log(`   API base:   http://localhost:${PORT}/api`);
    console.log(`   Website:    http://localhost:${PORT}`);
});
