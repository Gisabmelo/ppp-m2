const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { Reader, storage } = require('../models');

class AuthService {
  async registerReader(name, password) {
    // Check if reader already exists
    const existingReader = Array.from(storage.readers.values()).find(
      reader => reader.name === name
    );

    if (existingReader) {
      throw new Error('Reader already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new reader
    const reader = new Reader(uuidv4(), name, hashedPassword);
    storage.readers.set(reader.id, reader);

    // Return reader without password
    const { password: _, ...readerWithoutPassword } = reader;
    return readerWithoutPassword;
  }

  async loginReader(name, password) {
    // Find reader
    const reader = Array.from(storage.readers.values()).find(
      reader => reader.name === name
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
      { id: reader.id, name: reader.name },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    return { token };
  }
}

module.exports = new AuthService();