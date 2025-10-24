const readingProgressService = require('../services/reading-progress.service');

class ReadingProgressController {
  async getReaderProgress(req, res) {
    try {
      const readerId = req.user.id;
      const progress = readingProgressService.getReaderProgress(readerId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getProgressById(req, res) {
    try {
      const { id } = req.params;
      const readerId = req.user.id;
      const progress = readingProgressService.getProgressById(id, readerId);
      res.json(progress);
    } catch (error) {
      if (error.message === 'Reading progress not found') {
        return res.status(404).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async createProgress(req, res) {
    try {
      const { bookId, isCompleted } = req.body;
      const readerId = req.user.id;

      if (!bookId || isCompleted === undefined) {
        return res.status(400).json({ message: 'All fields are required' });
      }

      const progress = readingProgressService.createProgress(
        readerId,
        bookId,
        isCompleted
      );
      res.status(201).json(progress);
    } catch (error) {
      if (error.message === 'Book not found') {
        return res.status(404).json({ message: error.message });
      }
      if (error.message === 'Reading progress already exists for this book') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async updateProgress(req, res) {
    try {
      const { id } = req.params;
      const { isCompleted } = req.body;
      const readerId = req.user.id;

      if (isCompleted === undefined) {
        return res.status(400).json({ message: 'isCompleted field is required' });
      }

      const progress = readingProgressService.updateProgress(
        id,
        readerId,
        isCompleted
      );
      res.json(progress);
    } catch (error) {
      if (error.message === 'Reading progress not found') {
        return res.status(404).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async deleteProgress(req, res) {
    try {
      const { id } = req.params;
      const readerId = req.user.id;
      readingProgressService.deleteProgress(id, readerId);
      res.status(204).send();
    } catch (error) {
      if (error.message === 'Reading progress not found') {
        return res.status(404).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = new ReadingProgressController();