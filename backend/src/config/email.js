const nodemailer = require('nodemailer');
const logger = require('../utils/logger');

const createTransporter = () => {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // true for 465, false for 587 (STARTTLS)
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  // Verify connection on startup
  transporter.verify((error) => {
    if (error) {
      logger.error(`SMTP connection failed: ${error.message}`);
      logger.warn('Email sending will not work until SMTP is configured correctly.');
    } else {
      logger.info('SMTP server is ready to send emails');
    }
  });

  return transporter;
};

module.exports = createTransporter();
