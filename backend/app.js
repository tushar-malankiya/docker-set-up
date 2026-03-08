const express = require('express');
const cors = require('cors');
const app = express();

// Enable CORS for all origins
app.use(cors());

// Or limit to specific origin
// app.use(cors({ origin: 'http://localhost' }));

app.get('/api/data', (req, res) => {
  res.json({ message: 'Hello from backend',     time: new Date() });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});