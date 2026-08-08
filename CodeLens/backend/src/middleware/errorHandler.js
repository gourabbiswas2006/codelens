// Registered last in app.js. Never leaks stack traces to the client.
function errorHandler(err, _req, res, _next) {
  const status = err.status || 500;
  const errorCode = err.errorCode || "INTERNAL_ERROR";
  if (status >= 500) {
    console.error("Unhandled server error:", err);
  }
  res.status(status).json({
    success: false,
    message: status >= 500 ? "Something went wrong." : err.message,
    errorCode,
  });
}

function notFoundHandler(_req, res) {
  res.status(404).json({
    success: false,
    message: "Not found.",
    errorCode: "NOT_FOUND",
  });
}

module.exports = { errorHandler, notFoundHandler };
