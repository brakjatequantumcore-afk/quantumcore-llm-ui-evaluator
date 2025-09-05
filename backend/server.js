const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.get('/api/ping', (req, res) => {
  res.send({ message: 'pong' });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});