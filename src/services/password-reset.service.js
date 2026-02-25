import { hashData } from '../utils/utils.hash.js';
import { generateVerificationCode } from '../utils/utils.helper.js';
import User from '../models/User.js';
import { sendPasswordResetEmail } from './email.service.js';

//  * Request password reset

export const requestPasswordReset = async (email) => {
  try {
    // Find user by email
    const user = await User.getUserByEmail(email);

    if (!user) {
      // Don't reveal if email exists (security best practice)
      return {
        message: 'If an account with that email exists, a password reset link has been sent.'
      };
    }

    // Generate reset code
    const resetCode = generateVerificationCode(8);

    // Set expiration to 24 hours from now
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    // Store reset code in database
    await User.storePasswordResetCode(user.user_id, resetCode, expiresAt);

    // Send password reset email
    await sendPasswordResetEmail({
      email: user.email,
      fullName: user.full_name,
      resetCode
    });

    return {
      message: 'If an account with that email exists, a password reset link has been sent.'
    };
  } catch (error) {
    console.log('Database error in requestPasswordReset:', error.message, '- Code: 500');
    throw error;
  }
};

//  * Reset password with verification code

export const resetPassword = async (resetCode, newPassword, confirmPassword) => {
  try {
    // Validate passwords match
    if (newPassword !== confirmPassword) {
      throw new Error('Passwords do not match');
    }

    // Validate password length
    if (newPassword.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    // Find user by reset code
    const user = await User.getUserByPasswordResetCode(resetCode);

    if (!user) {
      throw new Error('Invalid or expired reset code');
    }

    // Hash new password
    const hashedPassword = await hashData(newPassword);
    if (!hashedPassword) {
      throw new Error('Failed to process password');
    }

    // Update password
    const updatedUser = await User.updateUserPassword(user.user_id, hashedPassword);

    return {
      message: 'Password reset successfully',
      user: updatedUser
    };
  } catch (error) {
    console.log('Database error in resetPassword:', error.message, '- Code: 500');
    throw error;
  }
};
