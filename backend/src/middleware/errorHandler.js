import { env } from '../config/env.js';

export class ApiError extends Error {
  constructor(statusCode, message, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

export function notFoundHandler(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Something went wrong on our end.';
  let errors = err.errors || null;

  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Please check the highlighted fields and try again.';
    errors = {};
    for (const [field, detail] of Object.entries(err.errors || {})) {
      errors[field] = detail.message;
    }
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'A record with that unique value already exists.';
  } else if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Invalid JSON payload in request body.';
  } else if (err.message && err.message.startsWith('CORS:')) {
    statusCode = 403;
  }

  if (statusCode >= 500 && env.nodeEnv === 'production') {
    console.error('[Server Error]', err);
    message = 'Internal server error. Please try again shortly.';
  } else if (statusCode >= 500) {
    console.error('[Server Error]', err);
  }

  return res.status(statusCode).json({
    success: false,
    message,
    ...(errors ? { errors } : {}),
  });
}
