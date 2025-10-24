const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { Reader, storage } = require('../models');

class AuthService {
  async registerReader(name, email, password) {
    // Check if reader already exists
    const existingReader = Array.from(storage.readers.values()).find(
      (reader) => reader.email === email
    );

    if (existingReader) {
      throw new Error('Email already registered');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new reader
    const newReader = new Reader(uuidv4(), name, email, hashedPassword);
    storage.readers.set(newReader.id, newReader);

    return newReader;
  }

  async loginReader(email, password) {
    // Find reader
    const reader = Array.from(storage.readers.values()).find(
      (reader) => reader.email === email
    );

    if (!reader) {
      throw new Error('Invalid credentials');
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, reader.password);

    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: reader.id, email: reader.email },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN,
      }
    );

    return token;
  }
}

module.exports = new AuthService();