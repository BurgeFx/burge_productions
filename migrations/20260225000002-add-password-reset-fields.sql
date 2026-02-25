ALTER TABLE users ADD COLUMN password_reset_code VARCHAR(255);
ALTER TABLE users ADD COLUMN password_reset_expires TIMESTAMP;
