function errorHandler(err, req, res, next) {
  const status = Number(err.statusCode || err.status || 500);
  const message = err.message || 'Server error';

  if (process.env.NODE_ENV !== 'test') {
    // eslint-disable-next-line no-console
    console.error('[error]', err);
  }

  res.status(status).json({
    message,
    ...(process.env.NODE_ENV === 'development' ? { stack: err.stack } : {})
  });
}

module.exports = { errorHandler };

