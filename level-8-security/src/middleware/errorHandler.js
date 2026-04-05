const { AppError, ValidationError, NotFoundError } = require('./ErrorHandler');

const errorHandler = (err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.isOperational ? err.message : 'Internal server error'
    });
};

module.exports = { errorHandler };