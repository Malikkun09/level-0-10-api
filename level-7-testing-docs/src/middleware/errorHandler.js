class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;
    }
}

class ValidationError extends AppError {
    constructor(message) { super(message); this.statusCode = 400; }
}

class NotFoundError extends AppError {
    constructor(message = 'Resource not found') { super(message); this.statusCode = 404; }
}

const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: err.isOperational ? err.message : 'Internal server error'
    });
};

const notFoundHandler = (req, res, next) => next(new NotFoundError());

module.exports = { AppError, ValidationError, NotFoundError, errorHandler, notFoundHandler };