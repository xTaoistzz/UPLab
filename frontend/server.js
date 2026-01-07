const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Serve static files
app.use(express.static('public'));

// Main route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check
app.get('/health', (req, res) => {
    res.json({ 
        service: 'Frontend',
        status: 'healthy',
        port: PORT
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🎨 Frontend Server running on port ${PORT}`);
});
