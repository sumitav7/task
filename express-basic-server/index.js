// Import express
const express = require('express');

// Create express app
const app = express();

// Define port
const PORT = 3000;

// Middleware (example)
app.use(express.json());

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to Home Page');
});

// About Route
app.get('/about', (req, res) => {
    res.send('This is About Page');
});

// Contact Route
app.get('/contact', (req, res) => {
    res.send('Contact us at: abc@gmail.com');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
