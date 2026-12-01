const errorMiddleware = (error, req, res, next) => {
  let status = error.statusCode || 500
  if (error.name === 'ValidationError' || error.name === 'CastError' || error.code === 11000) status = 400
  res.status(status).json({ message: error.code === 11000 ? 'That email already exists' : error.message || 'Something went wrong' })
}
export default errorMiddleware
