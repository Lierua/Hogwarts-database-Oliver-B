const errorMessages = {
  400: "Bad Request",
  401: "Unauthorized",
  404: "Not Found",
  409: "Conflict",
  500: "Internal Server Error",
};

export default (err, req, res, next) => {
  console.log(err.message);

  const statusCode = err.statusCode || 500;
  const error = errorMessages[statusCode] || "Internal Server Error";

  res.status(statusCode).json({
    message: err.message || "Something went wrong",
    error: error,
    statusCode: statusCode,
  });
};
