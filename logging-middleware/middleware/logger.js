const axios = require('axios');

const LOGGING_API_URL = process.env.LOGGING_API_URL || ''; // set your logs API URL here or via env

/**
 * Logger middleware for Express
 */
function logger(req, res, next) {
  const logEntry = {
    level: 'info',
    message: `Request to ${req.method} ${req.originalUrl}`,
    timestamp: new Date().toISOString(),
    stack: '',
    package: 'your-package-name',
  };

  if (LOGGING_API_URL) {
    // Send log to external logging API
    axios.post(LOGGING_API_URL, logEntry).catch(() => {
      // Fail silently or handle errors here
    });
  } else {
    // Fallback: log to console
    console.log(`[LOG] ${logEntry.timestamp}: ${logEntry.level.toUpperCase()} - ${logEntry.message}`);
  }

  next();
}

module.exports = logger;
