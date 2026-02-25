import db from '../config/db/index.js';

// check if user exist by emal
export const getUserByEmail = async (email) => {
  try {
    const user = await db.oneOrNone(
      'SELECT user_id, email, username, full_name, is_verified FROM users WHERE LOWER(email) = LOWER($1)',
      [email]
    );
    return user;
  } catch (error) {
    console.log('Database error in getUserByEmail:', error.message, '- Code: 500');
    throw error;
  }
};

// check if user exist by username
export const getUserByUsername = async (username) => {
  try {
    const user = await db.oneOrNone(
      'SELECT user_id, email, username, full_name, is_verified FROM users WHERE LOWER(username) = LOWER($1)',
      [username]
    );
    return user;
  } catch (error) {
    console.log('Database error in getUserByUsername:', error.message, '- Code: 500');
    throw error;
  }
};

// create a new user
export const createUser = async (userData) => {
  try {
    const { email, username, fullName, hashedPassword } = userData;
    
    const user = await db.one(
      `INSERT INTO users (email, username, full_name, password, is_verified, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
       RETURNING user_id, email, username, full_name, is_verified, created_at`,
      [email, username, fullName, hashedPassword, false]
    );
    
    return user;
  } catch (error) {
    console.log('Database error in createUser:', error.message, '- Code: 500');
    throw error;
  }
};

// get user by id with password
export const getUserByIdWithPassword = async (userId) => {
  try {
    const user = await db.oneOrNone(
      'SELECT user_id, email, username, full_name, password, is_verified FROM users WHERE user_id = $1',
      [userId]
    );
    return user;
  } catch (error) {
    console.log('Database error in getUserByIdWithPassword:', error.message, '- Code: 500');
    throw error;
  }
};

// get user by email with password
export const getUserByEmailWithPassword = async (email) => {
  try {
    const user = await db.oneOrNone(
      'SELECT user_id, email, username, full_name, password, is_verified FROM users WHERE LOWER(email) = LOWER($1)',
      [email]
    );
    return user;
  } catch (error) {
    console.log('Database error in getUserByEmailWithPassword:', error.message, '- Code: 500');
    throw error;
  }
};

// update user is verified
export const verifyUser = async (userId) => {
  try {
    const user = await db.one(
      'UPDATE users SET is_verified = true, updated_at = CURRENT_TIMESTAMP WHERE user_id = $1 RETURNING user_id, email, username, full_name, is_verified',
      [userId]
    );
    return user;
  } catch (error) {
    console.log('Database error in verifyUser:', error.message, '- Code: 500');
    throw error;
  }
};

// store code to db
export const storeVerificationCode = async (userId, verificationCode) => {
  try {
    const user = await db.one(
      'UPDATE users SET verification_code = $1, updated_at = CURRENT_TIMESTAMP WHERE user_id = $1 RETURNING user_id, email, username, full_name, verification_code',
      [userId, verificationCode]
    );
    return user;
  } catch (error) {
    console.log('Database error in storeVerificationCode:', error.message, '- Code: 500');
    throw error;
  }
};

// get user with code
export const getUserByVerificationCode = async (verificationCode) => {
  try {
    const user = await db.oneOrNone(
      'SELECT user_id, email, username, full_name, verification_code, is_verified FROM users WHERE verification_code = $1',
      [verificationCode]
    );
    return user;
  } catch (error) {
    console.log('Database error in getUserByVerificationCode:', error.message, '- Code: 500');
    throw error;
  }
};

// store password reset code 
export const storePasswordResetCode = async (userId, resetCode, expiresAt) => {
  try {
    const user = await db.one(
      'UPDATE users SET password_reset_code = $1, password_reset_expires = $2, updated_at = CURRENT_TIMESTAMP WHERE user_id = $3 RETURNING user_id, email, username, full_name',
      [resetCode, expiresAt, userId]
    );
    return user;
  } catch (error) {
    console.log('Database error in storePasswordResetCode:', error.message, '- Code: 500');
    throw error;
  }
};

// get user by passwrod
export const getUserByPasswordResetCode = async (resetCode) => {
  try {
    const user = await db.oneOrNone(
      'SELECT user_id, email, username, full_name, password_reset_expires FROM users WHERE password_reset_code = $1 AND password_reset_expires > NOW()',
      [resetCode]
    );
    return user;
  } catch (error) {
    console.log('Database error in getUserByPasswordResetCode:', error.message, '- Code: 500');
    throw error;
  }
};

// update user password
export const updateUserPassword = async (userId, newHashedPassword) => {
  try {
    const user = await db.one(
      'UPDATE users SET password = $1, password_reset_code = NULL, password_reset_expires = NULL, updated_at = CURRENT_TIMESTAMP WHERE user_id = $2 RETURNING user_id, email, username, full_name, is_verified',
      [newHashedPassword, userId]
    );
    return user;
  } catch (error) {
    console.log('Database error in updateUserPassword:', error.message, '- Code: 500');
    throw error;
  }
};
