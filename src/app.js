const express = require('express');
const campusRoutes = require('./route/routes');

const app = express();
app.use(express.json());

// Health check
app.get('/test', (req, res) => {
  res.send('Campus API is running');
});

app.use('/api/campuses', campusRoutes);

module.exports = app;