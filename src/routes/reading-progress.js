const express = require('express');
const router = express.Router();
const readingProgressController = require('../controllers/reading-progress.controller');
const { authenticateToken } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

// Reading progress routes
router.get('/', readingProgressController.getReaderProgress);
router.get('/books/:bookId', readingProgressController.getProgress);
router.get('/:id', readingProgressController.getProgressById);
router.post('/', readingProgressController.createProgress);
router.put('/:id', readingProgressController.updateProgress);
router.delete('/:id', readingProgressController.deleteProgress);

// Book-specific reading progress routes
router.post('/books/:bookId/start', readingProgressController.startReading);
router.put('/books/:bookId/update', readingProgressController.updateProgress);
router.put('/books/:bookId/finish', readingProgressController.finishReading);

module.exports = router;