const errorMiddleware = (error, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode

  if (error.name === 'CastError') {
    statusCode = 400
  }

  if (error.code === 11000) {
    statusCode = 400
  }

  res.status(statusCode).json({
    message: error.message || 'Something went wrong'
  })
}

export default errorMiddleware
