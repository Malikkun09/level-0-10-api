class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}

class ValidationError extends AppError {
    constructor(message, errors = []) {
        super(message);
        this.statusCode = 400;
        this.errors = errors;
    }
}

class NotFoundError extends AppError {
    constructor(message = 'Resource not found') {
        super(message);
        this.statusCode = 404;
    }
}

class UnauthorizedError extends AppError {
    constructor(message = 'Unauthorized') {
        super(message);
        this.statusCode = 401;
    }
}

module.exports = { AppError, ValidationError, NotFoundError, UnauthorizedError };