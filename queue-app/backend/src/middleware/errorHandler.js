// Catches anything thrown/passed to next(err) in controllers and returns clean JSON
// instead of leaking stack traces or crashing the server.
function errorHandler(err, req, res, next) {
  console.error(err); // keep server-side logs for debugging

  const status = err.status || 500;
  const message = err.message || "Something went wrong";

  res.status(status).json({ message });
}

module.exports = errorHandler;
