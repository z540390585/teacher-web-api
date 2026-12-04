
const express = require('express');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Teacher Web API is running'
  });
});

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

const PORT = process.env.PORT || 80;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Teacher Web API running on port ${PORT}`);
});

