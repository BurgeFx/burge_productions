import { decodeJWTToken } from '../utils/utils.helper.js';

/**
 * Middleware to verify JWT token
 * Protects routes that require authentication
 */
export const verifyToken = async (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      console.log('Token validation error in verifyToken middleware: No authorization header provided - Code: 401');
      return res.status(401).json({
        status: 'error',
        code: 401,
        message: 'No authorization token provided'
      });
    }

    // Extract token from "Bearer <token>"
    const token = authHeader.split(' ')[1];

    if (!token) {
      console.log('Token validation error in verifyToken middleware: Invalid token format - Code: 401');
      return res.status(401).json({
        status: 'error',
        code: 401,
        message: 'Invalid token format. Use "Bearer <token>"'
      });
    }

    // Verify and decode token
    const decoded = decodeJWTToken(token);

    if (!decoded) {
      console.log('Token validation error in verifyToken middleware: Decoded token is invalid - Code: 401');
      return res.status(401).json({
        status: 'error',
        code: 401,
        message: 'Invalid or expired token'
      });
    }

    // Attach user info to request
    req.user = decoded;
    next();
  } catch (error) {
    if (error.message === 'jwt malformed') {
      console.log('Token error in verifyToken middleware: Malformed token - Code: 401');
      return res.status(401).json({
        status: 'error',
        code: 401,
        message: 'Invalid token format'
      });
    } else if (error.message === 'jwt expired') {
      console.log('Token error in verifyToken middleware: Expired token - Code: 401');
      return res.status(401).json({
        status: 'error',
        code: 401,
        message: 'Token has expired. Please log in again'
      });
    } else {
      console.log('Token verification error in verifyToken middleware:', error.message, '- Code: 401');
      return res.status(401).json({
        status: 'error',
        code: 401,
        message: 'Token verification failed'
      });
    }
  }
};
