const { AppError, ValidationError, NotFoundError } = require('./ErrorHandler');

const errorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    if (err.isOperational) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            ...(err.errors && { errors: err.errors })
        });
    }

    console.error('ERROR:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
};

const notFoundHandler = (req, res, next) => {
    next(new NotFoundError(`Route ${req.originalUrl} not found`));
};

module.exports = { errorHandler, notFoundHandler };