const express = require('express');
const router = express.Router();
const readingProgressController = require('../controllers/reading-progress.controller');
const { authenticateToken } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

router.get('/', readingProgressController.getReaderProgress);
router.get('/:id', readingProgressController.getProgressById);
router.post('/', readingProgressController.createProgress);
router.put('/:id', readingProgressController.updateProgress);
router.delete('/:id', readingProgressController.deleteProgress);

module.exports = router;