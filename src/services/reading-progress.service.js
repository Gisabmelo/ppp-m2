const { v4: uuidv4 } = require('uuid');
const { ReadingProgress, storage } = require('../models');
const bookService = require('./book.service');

class ReadingProgressService {
  getReaderProgress(readerId) {
    return Array.from(storage.readingProgress.values())
      .filter(progress => progress.readerId === readerId);
  }

  getProgressById(id, readerId) {
    const progress = storage.readingProgress.get(id);
    if (!progress || progress.readerId !== readerId) {
      throw new Error('Reading progress not found');
    }
    return progress;
  }

  async createProgress(readerId, bookId, isRead) {
    // Verify book exists
    bookService.getBookById(bookId);

    // Check if progress already exists
    const existingProgress = Array.from(storage.readingProgress.values())
      .find(p => p.readerId === readerId && p.bookId === bookId);

    if (existingProgress) {
      throw new Error('Reading progress already exists for this book');
    }

    const readDate = isRead ? new Date().toISOString() : null;
    const progress = new ReadingProgress(
      uuidv4(),
      readerId,
      bookId,
      isRead,
      readDate
    );

    // Update book read quantity if the book is marked as read
    if (isRead) {
      await bookService.updateReadQuantity(bookId, true);
    }

    storage.readingProgress.set(progress.id, progress);
    return progress;
  }

  async updateProgress(id, readerId, isRead) {
    const progress = this.getProgressById(id, readerId);
    const wasRead = progress.isRead;

    // Only update book read quantity if read status changed
    if (wasRead !== isRead) {
      await bookService.updateReadQuantity(progress.bookId, isRead);
    }

    const readDate = isRead ? new Date().toISOString() : null;
    const updatedProgress = new ReadingProgress(
      id,
      readerId,
      progress.bookId,
      isRead,
      readDate
    );

    storage.readingProgress.set(id, updatedProgress);
    return updatedProgress;
  }

  async deleteProgress(id, readerId) {
    const progress = this.getProgressById(id, readerId);
    
    // If the progress was marked as read, decrement the book's read quantity
    if (progress.isRead) {
      await bookService.updateReadQuantity(progress.bookId, false);
    }

    storage.readingProgress.delete(id);
  }
}

module.exports = new ReadingProgressService();