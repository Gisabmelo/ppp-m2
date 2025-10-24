const { v4: uuidv4 } = require('uuid');
const { ReadingProgress, storage } = require('../models');

class ReadingProgressService {
  getReaderProgress(readerId) {
    return Array.from(storage.readingProgress.values()).filter(
      (progress) => progress.readerId === readerId
    );
  }

  getProgressById(id, readerId) {
    const progress = storage.readingProgress.get(id);
    if (!progress || progress.readerId !== readerId) {
      throw new Error('Reading progress not found');
    }
    return progress;
  }

  createProgress(readerId, bookId, isCompleted) {
    // Validate book exists
    if (!storage.books.has(bookId)) {
      throw new Error('Book not found');
    }

    // Check if progress already exists
    const existingProgress = Array.from(storage.readingProgress.values()).find(
      (progress) => progress.readerId === readerId && progress.bookId === bookId
    );

    if (existingProgress) {
      throw new Error('Reading progress already exists for this book');
    }

    const completedDate = isCompleted ? new Date().toISOString() : null;
    const newProgress = new ReadingProgress(
      uuidv4(),
      readerId,
      bookId,
      isCompleted,
      completedDate
    );

    storage.readingProgress.set(newProgress.id, newProgress);
    return newProgress;
  }

  updateProgress(id, readerId, isCompleted) {
    const progress = this.getProgressById(id, readerId);
    
    const completedDate = isCompleted ? new Date().toISOString() : null;
    const updatedProgress = new ReadingProgress(
      id,
      readerId,
      progress.bookId,
      isCompleted,
      completedDate
    );

    storage.readingProgress.set(id, updatedProgress);
    return updatedProgress;
  }

  deleteProgress(id, readerId) {
    const progress = this.getProgressById(id, readerId);
    storage.readingProgress.delete(id);
  }
}

module.exports = new ReadingProgressService();