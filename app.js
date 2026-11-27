const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Node.js Demo App!',
        project: 'DevOps Internship Task 1',
        status: 'running',
        technology: 'Node.js + Express'
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy'
    });
});

module.exports = app;
