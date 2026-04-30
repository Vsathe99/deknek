const AuthService = require('../services/auth.service');
const EmailService = require('../services/email.service');
const logger = require('../utils/logger');

/**
 * @desc    Register a new user
 * @route   POST /api/auth/signup
 * @access  Public
 */
const signup = async (req, res, next) => {
  try {
    const { email, password, name } = req.body;

    const { user, verificationToken } = await AuthService.signup({
      email,
      password,
      name,
    });

    // Send verification email (don't block response on failure)
    EmailService.sendVerificationEmail(user.email, verificationToken).catch((err) => {
      logger.error(`Failed to send verification email: ${err.message}`);
    });

    res.status(201).json({
      status: 'success',
      message: 'Account created successfully. Please check your email to verify your account.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Verify email address
 * @route   POST /api/auth/verify-email
 * @access  Public
 */
const verifyEmail = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const user = await AuthService.verifyEmail(email, otp);

    // Send welcome email
    EmailService.sendWelcomeEmail(user.email).catch((err) => {
      logger.error(`Failed to send welcome email: ${err.message}`);
    });

    res.status(200).json({
      status: 'success',
      message: 'Email verified successfully. You can now log in.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const { user, accessToken, refreshToken } = await AuthService.login({
      email,
      password,
    });

    // Set JWT cookies
    AuthService.setTokenCookies(res, accessToken, refreshToken);

    res.status(200).json({
      status: 'success',
      message: 'Logged in successfully.',
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Logout user
 * @route   POST /api/auth/logout
 * @access  Private
 */
const logout = async (req, res, next) => {
  try {
    AuthService.clearTokenCookies(res);

    res.status(200).json({
      status: 'success',
      message: 'Logged out successfully.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get current user profile
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = async (req, res, next) => {
  try {
    res.status(200).json({
      status: 'success',
      data: { user: req.user },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Refresh access token
 * @route   POST /api/auth/refresh
 * @access  Public (requires refresh token cookie)
 */
const refreshToken = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken;

    const { user, accessToken, refreshToken: newRefreshToken } =
      await AuthService.refreshToken(token);

    AuthService.setTokenCookies(res, accessToken, newRefreshToken);

    res.status(200).json({
      status: 'success',
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Request password reset
 * @route   POST /api/auth/forgot-password
 * @access  Public
 */
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const result = await AuthService.forgotPassword(email);

    // Send reset email if user was found (but always return same response)
    if (result) {
      EmailService.sendPasswordResetEmail(result.user.email, result.resetToken).catch(
        (err) => {
          logger.error(`Failed to send reset email: ${err.message}`);
        }
      );
    }

    // Always return the same response to prevent email enumeration
    res.status(200).json({
      status: 'success',
      message: 'If an account with that email exists, a password reset link has been sent.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Reset password with token
 * @route   POST /api/auth/reset-password/:token
 * @access  Public
 */
const resetPassword = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    await AuthService.resetPassword(token, password);

    res.status(200).json({
      status: 'success',
      message: 'Password reset successfully. You can now log in with your new password.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  signup,
  verifyEmail,
  login,
  logout,
  getMe,
  refreshToken,
  forgotPassword,
  resetPassword,
};
