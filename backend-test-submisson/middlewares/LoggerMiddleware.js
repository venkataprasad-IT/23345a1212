const logger = require('../../logging-middleware/middleware/logger');

function loggerMiddleware(req, res, next) {
  // Use the enhanced logger from logging-middleware
  logger(req, res, next);
}

module.exports = loggerMiddleware;
