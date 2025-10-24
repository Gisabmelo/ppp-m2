const { v4: uuidv4 } = require('uuid');
const { Book, storage } = require('../models');

class BookService {
  getAllBooks() {
    return Array.from(storage.books.values());
  }

  getBookById(id) {
    const book = storage.books.get(id);
    if (!book) {
      throw new Error('Book not found');
    }
    return book;
  }

  createBook(name, author, genre, totalQuantity) {
    const newBook = new Book(uuidv4(), name, author, genre, totalQuantity);
    storage.books.set(newBook.id, newBook);
    return newBook;
  }

  updateBook(id, updates) {
    const book = this.getBookById(id);
    const updatedBook = new Book(
      id,
      updates.name || book.name,
      updates.author || book.author,
      updates.genre || book.genre,
      updates.totalQuantity !== undefined ? updates.totalQuantity : book.totalQuantity,
      updates.readQuantity !== undefined ? updates.readQuantity : book.readQuantity
    );
    storage.books.set(id, updatedBook);
    return updatedBook;
  }

  deleteBook(id) {
    if (!storage.books.has(id)) {
      throw new Error('Book not found');
    }
    storage.books.delete(id);
  }

  updateReadQuantity(id, increment = true) {
    const book = this.getBookById(id);
    const readQuantity = increment ? book.readQuantity + 1 : book.readQuantity - 1;
    
    if (readQuantity < 0) {
      throw new Error('Read quantity cannot be negative');
    }
    if (readQuantity > book.totalQuantity) {
      throw new Error('Read quantity cannot exceed total quantity');
    }

    return this.updateBook(id, { readQuantity });
  }
}

module.exports = new BookService();