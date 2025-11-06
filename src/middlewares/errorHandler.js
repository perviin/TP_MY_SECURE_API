export const errorHandler = (err, req, res, next) => {
  const code = err.status || 500;
  const message = err.message || "Internal server error";
  res.status(code).json({ error: message });
};