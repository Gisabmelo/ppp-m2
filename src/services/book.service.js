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

  createBook(title, author, genreId, quantity) {
    // Validate genre exists
    if (!storage.genres.has(genreId)) {
      throw new Error('Genre not found');
    }

    const newBook = new Book(uuidv4(), title, author, genreId, quantity);
    storage.books.set(newBook.id, newBook);
    return newBook;
  }

  updateBook(id, title, author, genreId, quantity) {
    if (!storage.books.has(id)) {
      throw new Error('Book not found');
    }

    if (genreId && !storage.genres.has(genreId)) {
      throw new Error('Genre not found');
    }

    const book = storage.books.get(id);
    const updatedBook = new Book(
      id,
      title || book.title,
      author || book.author,
      genreId || book.genreId,
      quantity !== undefined ? quantity : book.quantity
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
}

module.exports = new BookService();