// middleware/logger.js
// Tutorial #8 - Custom Middleware

const logger = (req, res, next) => {
  console.log('New request made:');
  console.log('host: ', req.hostname);
  console.log('path: ', req.path);
  console.log('method: ', req.method);
  next();
};

module.exports = logger;