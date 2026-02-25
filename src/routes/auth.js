import express from 'express';
import { registerController, loginController, verifyEmailController } from '../controllers/auth.js';
import { forgotPasswordController, resetPasswordController } from '../controllers/password-reset.js';

const router = express.Router();

// regiter end point
router.post('/register', registerController);

// login end point
router.post('/login', loginController);

// verifyemailendpoint
router.post('/verify-email', verifyEmailController);

// reset password with email


router.post('/forgot-password', forgotPasswordController);

// reset password with code
router.post('/reset-password', resetPasswordController);

export default router;
