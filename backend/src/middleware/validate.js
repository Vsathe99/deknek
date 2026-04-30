const ApiError = require('../utils/ApiError');

/**
 * Middleware factory that validates req.body against a Zod schema.
 * Returns structured validation errors on failure.
 *
 * @param {import('zod').ZodSchema} schema - Zod schema to validate against
 */
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));

    return res.status(400).json({
      status: 'fail',
      message: 'Validation failed',
      errors,
    });
  }

  // Replace body with parsed (sanitized) data
  req.body = result.data;
  next();
};

module.exports = validate;
