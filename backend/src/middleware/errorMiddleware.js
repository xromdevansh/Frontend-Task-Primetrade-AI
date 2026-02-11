export const notFound = (_req, res) => res.status(404).json({ message: 'Route not found' });

export const errorHandler = (err, _req, res, _next) => {
  console.error(err);
  return res.status(500).json({ message: 'Internal server error' });
};
