const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User.model');
const ApiError = require('../utils/ApiError');
const logger = require('../utils/logger');

class AuthService {
  /**
   * Generate a random hex token (for email verification / password reset).
   */
  static generateToken() {
    return crypto.randomBytes(32).toString('hex');
  }

  /**
   * Generate a 6-digit OTP code for email verification.
   */
  static generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  /**
   * Sign a JWT access token.
   */
  static generateAccessToken(userId) {
    return jwt.sign({ userId }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    });
  }

  /**
   * Sign a JWT refresh token.
   */
  static generateRefreshToken(userId) {
    return jwt.sign({ userId }, process.env.JWT_REFRESH_SECRET, {
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
    });
  }

  /**
   * Set JWT cookies on the response.
   */
  static setTokenCookies(res, accessToken, refreshToken) {
    const isProduction = process.env.NODE_ENV === 'production';

    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: 15 * 60 * 1000, // 15 minutes
    });

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: '/api/auth/refresh', // Only sent to refresh endpoint
    });
  }

  /**
   * Clear JWT cookies.
   */
  static clearTokenCookies(res) {
    const isProduction = process.env.NODE_ENV === 'production';
    const opts = {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
    };
    res.clearCookie('accessToken', opts);
    res.clearCookie('refreshToken', { ...opts, path: '/api/auth/refresh' });
  }

  /**
   * Register a new user.
   * Returns { user, verificationToken }.
   */
  static async signup({ email, password, name }) {
    // Check for existing user
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      throw ApiError.conflict('An account with this email already exists.');
    }

    // Generate verification OTP
    const verificationToken = this.generateOTP();
    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    // Create user
    const user = await User.create({
      email: email.toLowerCase(),
      password,
      name: name || undefined,
      verificationToken,
      verificationExpires,
    });

    logger.info(`New user registered: ${user.email}`);

    return { user, verificationToken };
  }

  /**
   * Verify an email using the verification OTP.
   */
  static async verifyEmail(email, otp) {
    if (!email || !otp) {
      throw ApiError.badRequest('Email and OTP are required.');
    }

    const user = await User.findOne({
      email: email.toLowerCase(),
      verificationToken: otp,
      verificationExpires: { $gt: new Date() },
    });

    if (!user) {
      throw ApiError.badRequest('Invalid or expired OTP.');
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationExpires = undefined;
    await user.save();

    logger.info(`User verified: ${user.email}`);

    return user;
  }

  /**
   * Authenticate a user with email + password.
   * Returns { user, accessToken, refreshToken }.
   */
  static async login({ email, password }) {
    // Find user WITH password field
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    if (!user) {
      throw ApiError.unauthorized('Invalid email or password.');
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw ApiError.unauthorized('Invalid email or password.');
    }

    // Check verification - BYPASSED
    // if (!user.isVerified) {
    //   throw ApiError.forbidden(
    //     'Please verify your email before logging in. Check your inbox for the verification link.'
    //   );
    // }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate tokens
    const accessToken = this.generateAccessToken(user._id);
    const refreshToken = this.generateRefreshToken(user._id);

    logger.info(`User logged in: ${user.email}`);

    return { user, accessToken, refreshToken };
  }

  /**
   * Refresh the access token using a valid refresh token.
   */
  static async refreshToken(token) {
    if (!token) {
      throw ApiError.unauthorized('Refresh token not provided.');
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
      const user = await User.findById(decoded.userId);

      if (!user) {
        throw ApiError.unauthorized('User not found.');
      }

      const accessToken = this.generateAccessToken(user._id);
      const refreshToken = this.generateRefreshToken(user._id);

      return { user, accessToken, refreshToken };
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw ApiError.unauthorized('Invalid or expired refresh token.');
    }
  }

  /**
   * Initiate password reset — generates token and returns it.
   */
  static async forgotPassword(email) {
    const user = await User.findOne({ email: email.toLowerCase() });

    // Don't reveal whether the email exists
    if (!user) {
      logger.warn(`Password reset requested for non-existent email: ${email}`);
      return null;
    }

    const resetToken = this.generateToken();
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await user.save();

    logger.info(`Password reset token generated for: ${user.email}`);

    return { user, resetToken };
  }

  /**
   * Reset password using the reset token.
   */
  static async resetPassword(token, newPassword) {
    if (!token) {
      throw ApiError.badRequest('Reset token is required.');
    }

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: new Date() },
    }).select('+password');

    if (!user) {
      throw ApiError.badRequest('Invalid or expired reset token.');
    }

    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    logger.info(`Password reset successful for: ${user.email}`);

    return user;
  }
}

module.exports = AuthService;
