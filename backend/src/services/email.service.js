const transporter = require('../config/email');
const logger = require('../utils/logger');

class EmailService {
  /**
   * Send an email using Nodemailer.
   */
  static async sendEmail({ to, subject, html }) {
    try {
      const info = await transporter.sendMail({
        from: `"Deknek" <${process.env.GMAIL_USER}>`,
        to,
        subject,
        html,
      });
      logger.info(`Email sent to ${to}: ${info.messageId}`);
      return info;
    } catch (error) {
      logger.error(`Failed to send email to ${to}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Send email verification OTP.
   */
  static async sendVerificationEmail(email, otp) {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin:0;padding:0;background-color:#0a0a1a;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:40px auto;background:linear-gradient(135deg,#12122a 0%,#1a1a3e 100%);border-radius:16px;border:1px solid rgba(99,102,241,0.2);overflow:hidden;">
          <tr>
            <td style="padding:40px 40px 20px;">
              <h1 style="margin:0;font-size:28px;font-weight:700;background:linear-gradient(135deg,#818cf8,#6366f1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">Deknek</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:0 40px;">
              <h2 style="margin:0 0 16px;color:#e2e8f0;font-size:22px;font-weight:600;">Verify your email address</h2>
              <p style="margin:0 0 24px;color:#94a3b8;font-size:15px;line-height:1.7;">
                Welcome to Deknek! Please enter the following 6-digit code to verify your email address and activate your account.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:0 40px 24px;text-align:center;">
              <div style="display:inline-block;padding:16px 32px;background:rgba(99,102,241,0.1);border:1px solid rgba(99,102,241,0.3);border-radius:12px;">
                <span style="font-size:32px;font-weight:700;letter-spacing:8px;color:#818cf8;">${otp}</span>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:0 40px 40px;">
              <div style="border-top:1px solid rgba(99,102,241,0.15);padding-top:20px;">
                <p style="margin:0;color:#475569;font-size:12px;">This link expires in 24 hours. If you didn't create an account, you can safely ignore this email.</p>
              </div>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: email,
      subject: 'Verify your Deknek account',
      html,
    });
  }

  /**
   * Send password reset link.
   */
  static async sendPasswordResetEmail(email, token) {
    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${token}`;

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin:0;padding:0;background-color:#0a0a1a;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:40px auto;background:linear-gradient(135deg,#12122a 0%,#1a1a3e 100%);border-radius:16px;border:1px solid rgba(99,102,241,0.2);overflow:hidden;">
          <tr>
            <td style="padding:40px 40px 20px;">
              <h1 style="margin:0;font-size:28px;font-weight:700;background:linear-gradient(135deg,#818cf8,#6366f1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">Deknek</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:0 40px;">
              <h2 style="margin:0 0 16px;color:#e2e8f0;font-size:22px;font-weight:600;">Reset your password</h2>
              <p style="margin:0 0 24px;color:#94a3b8;font-size:15px;line-height:1.7;">
                We received a request to reset your password. Click the button below to choose a new one. This link is valid for <strong style="color:#e2e8f0;">1 hour</strong>.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:0 40px 24px;">
              <a href="${resetUrl}" style="display:inline-block;padding:14px 32px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#ffffff;text-decoration:none;border-radius:10px;font-weight:600;font-size:15px;">
                Reset Password
              </a>
            </td>
          </tr>
          <tr>
            <td style="padding:0 40px;">
              <p style="margin:0 0 8px;color:#64748b;font-size:13px;">Or copy this link into your browser:</p>
              <p style="margin:0 0 24px;color:#818cf8;font-size:13px;word-break:break-all;">${resetUrl}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:0 40px 40px;">
              <div style="border-top:1px solid rgba(99,102,241,0.15);padding-top:20px;">
                <p style="margin:0;color:#475569;font-size:12px;">If you didn't request a password reset, you can safely ignore this email. Your password will remain unchanged.</p>
              </div>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: email,
      subject: 'Reset your Deknek password',
      html,
    });
  }

  /**
   * Send welcome email after successful verification.
   */
  static async sendWelcomeEmail(email) {
    const loginUrl = `${process.env.CLIENT_URL}/login`;

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin:0;padding:0;background-color:#0a0a1a;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:40px auto;background:linear-gradient(135deg,#12122a 0%,#1a1a3e 100%);border-radius:16px;border:1px solid rgba(99,102,241,0.2);overflow:hidden;">
          <tr>
            <td style="padding:40px 40px 20px;">
              <h1 style="margin:0;font-size:28px;font-weight:700;background:linear-gradient(135deg,#818cf8,#6366f1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">Deknek</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:0 40px;">
              <h2 style="margin:0 0 16px;color:#e2e8f0;font-size:22px;font-weight:600;">🎉 Welcome aboard!</h2>
              <p style="margin:0 0 24px;color:#94a3b8;font-size:15px;line-height:1.7;">
                Your email has been verified successfully. You're all set to start using Deknek!
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:0 40px 24px;">
              <a href="${loginUrl}" style="display:inline-block;padding:14px 32px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#ffffff;text-decoration:none;border-radius:10px;font-weight:600;font-size:15px;">
                Go to Dashboard
              </a>
            </td>
          </tr>
          <tr>
            <td style="padding:0 40px 40px;">
              <div style="border-top:1px solid rgba(99,102,241,0.15);padding-top:20px;">
                <p style="margin:0;color:#475569;font-size:12px;">Thank you for joining Deknek. If you have any questions, feel free to reach out.</p>
              </div>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: email,
      subject: 'Welcome to Deknek! 🎉',
      html,
    });
  }
}

module.exports = EmailService;
