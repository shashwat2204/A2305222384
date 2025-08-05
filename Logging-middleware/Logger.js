const fetch = require('node-fetch'); 

const logger = async (req, res, next) => {
  const message = `${new Date().toISOString()} | ${req.method} ${req.originalUrl}`;

  try {
    await fetch('http://localhost:9000/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
  } catch (err) {
    console.error('Failed to send log:', err.message);
  }

  next();
};

module.exports = logger;