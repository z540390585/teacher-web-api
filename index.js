
const express = require('express');
const cloudbase = require('@cloudbase/js-sdk');

const app = express();

const cloudApp = cloudbase.init({
  env: 'cloud1-d0g9ghqyodaabe4a0'
});

const db = cloudApp.database();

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

app.get('/api/test-db', async (req, res) => {
  try {
    const result = await Promise.race([
      db.collection('staff').limit(1).get(),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Database timeout')), 10000)
      )
    ]);

    res.json({
      success: true,
      message: 'CloudBase database connected',
      count: result.data.length
    });
  } catch (error) {
    console.error('Database connection error:', error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

const PORT = process.env.PORT || 80;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Teacher Web API running on port ${PORT}`);
});

