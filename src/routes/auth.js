const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

// Reader registration
router.post('/register', authController.register);

// Reader login
router.post('/login', authController.login);

module.exports = router;