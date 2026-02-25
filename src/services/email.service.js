import transporter from '../config/email/index.js';

//  * Send email verification code to user

export const sendVerificationEmail = async (userData) => {
  try {
    const { email, fullName, verificationCode } = userData;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Email Verification - Burge Productions',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Welcome to Burge Productions!</h2>
          <p>Hi ${fullName},</p>
          <p>Thank you for signing up. To complete your registration and confirm your email address, please use the verification code below:</p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0; text-align: center;">
            <h3 style="margin: 0; color: #007bff; font-size: 32px; letter-spacing: 2px;">${verificationCode}</h3>
          </div>
          
          <p>This code will expire in 24 hours.</p>
          
          <p>If you didn't create this account, please ignore this email.</p>
          
          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
          <p style="color: #666; font-size: 12px;">
            © 2026 Burge Productions. All rights reserved.
          </p>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    return info;
  } catch (error) {
    console.log('Email service error in sendVerificationEmail:', error.message, '- Code: 500');
    throw error;
  }
};

//  * Send welcome email after email verification

export const sendWelcomeEmail = async (userData) => {
  try {
    const { email, fullName, username } = userData;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Welcome to Burge Productions!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Welcome ${fullName}!</h2>
          <p>Your email has been successfully verified.</p>
          
          <p>You can now log in to your account with:</p>
          <ul>
            <li>Username: <strong>${username}</strong></li>
            <li>Or your registered email address</li>
          </ul>
          
          <p>Thank you for being part of the Burge Productions community!</p>
          
          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
          <p style="color: #666; font-size: 12px;">
            © 2026 Burge Productions. All rights reserved.
          </p>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    return info;
  } catch (error) {
    console.log('Email service error in sendWelcomeEmail:', error.message, '- Code: 500');
    throw error;
  }
};

//  * Send password reset code to user

export const sendPasswordResetEmail = async (userData) => {
  try {
    const { email, fullName, resetCode } = userData;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Password Reset Request - Burge Productions',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Password Reset Request</h2>
          <p>Hi ${fullName},</p>
          <p>We received a request to reset your password. Use the code below to reset your password:</p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0; text-align: center;">
            <h3 style="margin: 0; color: #ff6b6b; font-size: 32px; letter-spacing: 2px;">${resetCode}</h3>
          </div>
          
          <p><strong>This code will expire in 24 hours.</strong></p>
          
          <p>If you didn't request a password reset, please ignore this email and your password will remain unchanged.</p>
          
          <p>For security reasons, never share this code with anyone.</p>
          
          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
          <p style="color: #666; font-size: 12px;">
            © 2026 Burge Productions. All rights reserved.
          </p>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    return info;
  } catch (error) {
    console.log('Email service error in sendPasswordResetEmail:', error.message, '- Code: 500');
    throw error;
  }
};
