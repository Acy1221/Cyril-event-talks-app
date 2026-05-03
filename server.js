const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to fetch the schedule
app.get('/api/schedule', (req, res) => {
  const schedulePath = path.join(__dirname, 'data', 'schedule.json');
  fs.readFile(schedulePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading schedule file:', err);
      return res.status(500).json({ error: 'Failed to load schedule' });
    }
    res.json(JSON.parse(data));
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
