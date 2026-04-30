const express = require('express');
const { z } = require('zod');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const authenticate = require('../middleware/auth.middleware');
const validate = require('../middleware/validate');
const { authLimiter } = require('../middleware/rateLimiter');

// Validation Schemas
const signupSchema = z.object({
  email: z.string().email('Please provide a valid email.').trim().toLowerCase(),
  password: z.string().min(8, 'Min 8 chars.')
    .regex(/[A-Z]/, 'Need uppercase.').regex(/[a-z]/, 'Need lowercase.')
    .regex(/[0-9]/, 'Need number.').regex(/[^A-Za-z0-9]/, 'Need special char.'),
  name: z.string().max(50).trim().optional(),
});
const loginSchema = z.object({
  email: z.string().email('Valid email required.').trim().toLowerCase(),
  password: z.string().min(1, 'Password required.'),
});
const forgotSchema = z.object({
  email: z.string().email('Valid email required.').trim().toLowerCase(),
});
const resetSchema = z.object({
  password: z.string().min(8, 'Min 8 chars.')
    .regex(/[A-Z]/, 'Need uppercase.').regex(/[a-z]/, 'Need lowercase.')
    .regex(/[0-9]/, 'Need number.').regex(/[^A-Za-z0-9]/, 'Need special char.'),
});
const verifySchema = z.object({
  email: z.string().email('Valid email required.').trim().toLowerCase(),
  otp: z.string().length(6, 'OTP must be 6 digits.'),
});

// Public Routes
router.post('/signup', authLimiter, validate(signupSchema), authController.signup);
router.post('/verify-email', authLimiter, validate(verifySchema), authController.verifyEmail);
router.post('/login', authLimiter, validate(loginSchema), authController.login);
router.post('/forgot-password', authLimiter, validate(forgotSchema), authController.forgotPassword);
router.post('/reset-password/:token', validate(resetSchema), authController.resetPassword);
router.post('/refresh', authController.refreshToken);

// Protected Routes
router.post('/logout', authenticate, authController.logout);
router.get('/me', authenticate, authController.getMe);

module.exports = router;
