const readingProgressService = require('../services/reading-progress.service');

class ReadingProgressController {
  async getReaderProgress(req, res) {
    try {
      const readerId = req.user.id;
      const progress = readingProgressService.getReaderProgress(readerId);
      res.json({
        status: 'success',
        data: progress
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  }

  async getProgressById(req, res) {
    try {
      const { id } = req.params;
      const readerId = req.user.id;
      const progress = readingProgressService.getProgressById(id, readerId);
      res.json({
        status: 'success',
        data: progress
      });
    } catch (error) {
      if (error.message === 'Reading progress not found') {
        return res.status(404).json({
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

  async createProgress(req, res) {
    try {
      const { bookId, isRead } = req.body;
      const readerId = req.user.id;

      if (!bookId || isRead === undefined) {
        return res.status(400).json({
          status: 'error',
          message: 'Book ID and read status are required'
        });
      }

      const progress = await readingProgressService.createProgress(
        readerId,
        bookId,
        isRead
      );

      res.status(201).json({
        status: 'success',
        data: progress
      });
    } catch (error) {
      if (error.message === 'Book not found') {
        return res.status(404).json({
          status: 'error',
          message: error.message
        });
      }
      if (error.message === 'Reading progress already exists for this book') {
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

  async updateProgress(req, res) {
    try {
      const { id } = req.params;
      const { isRead } = req.body;
      const readerId = req.user.id;

      if (isRead === undefined) {
        return res.status(400).json({
          status: 'error',
          message: 'Read status is required'
        });
      }

      const progress = await readingProgressService.updateProgress(
        id,
        readerId,
        isRead
      );

      res.json({
        status: 'success',
        data: progress
      });
    } catch (error) {
      if (error.message === 'Reading progress not found') {
        return res.status(404).json({
          status: 'error',
          message: error.message
        });
      }
      if (error.message.includes('quantity')) {
        return res.status(400).json({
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

  async deleteProgress(req, res) {
    try {
      const { id } = req.params;
      const readerId = req.user.id;
      await readingProgressService.deleteProgress(id, readerId);
      res.status(204).send();
    } catch (error) {
      if (error.message === 'Reading progress not found') {
        return res.status(404).json({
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

module.exports = new ReadingProgressController();