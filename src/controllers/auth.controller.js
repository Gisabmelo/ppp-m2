const authService = require('../services/auth.service');

class AuthController {
  async register(req, res) {
    try {
      const { name, password } = req.body;

      if (!name || !password) {
        return res.status(400).json({
          status: 'error',
          message: 'Name and password are required'
        });
      }

      const reader = await authService.registerReader(name, password);
      res.status(201).json({
        status: 'success',
        data: reader
      });
    } catch (error) {
      if (error.message === 'Reader already exists') {
        return res.status(409).json({
          status: 'error',
          message: error.message
        });
      }
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  }

  async login(req, res) {
    try {
      const { name, password } = req.body;

      if (!name || !password) {
        return res.status(400).json({
          status: 'error',
          message: 'Name and password are required'
        });
      }

      const result = await authService.loginReader(name, password);
      res.json({
        status: 'success',
        data: result
      });
    } catch (error) {
      if (error.message === 'Invalid credentials') {
        return res.status(401).json({
          status: 'error',
          message: error.message
        });
      }
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  }
}

module.exports = new AuthController();