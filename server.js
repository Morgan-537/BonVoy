require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const PORT= 5000;

// Serve static files (HTML, CSS, JS) from the current directory
app.use(express.static(path.join(__dirname,'/')));

// Route for the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});
// Route to securely share the Mapbox key with the frontend
app.get('/config', (req, res) => {
  res.json({
    mapboxKey: process.env.MAPBOX_KEY,
    unsplashKey: process.env.UNSPLASH_KEY,
    intaSendKey: process.env.INTASEND_KEY
  });
});

app.listen(PORT, () => {
    console.log(`🚀 BonVoy is running! View it at http://localhost:${PORT}`);
});