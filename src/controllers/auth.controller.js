const authService = require('../services/auth.service');

class AuthController {
  async register(req, res) {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
      }

      const reader = await authService.registerReader(name, email, password);
      
      // Remove password from response
      const { password: _, ...readerWithoutPassword } = reader;
      
      res.status(201).json(readerWithoutPassword);
    } catch (error) {
      if (error.message === 'Email already registered') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
      }

      const token = await authService.loginReader(email, password);
      res.json({ token });
    } catch (error) {
      if (error.message === 'Invalid credentials') {
        return res.status(401).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = new AuthController();