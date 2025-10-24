const bookService = require('../services/book.service');

class BookController {
  async getAllBooks(req, res) {
    try {
      const books = bookService.getAllBooks();
      res.json(books);
    } catch (error) {
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getBookById(req, res) {
    try {
      const { id } = req.params;
      const book = bookService.getBookById(id);
      res.json(book);
    } catch (error) {
      if (error.message === 'Book not found') {
        return res.status(404).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async createBook(req, res) {
    try {
      const { title, author, genreId, quantity } = req.body;

      if (!title || !author || !genreId || quantity === undefined) {
        return res.status(400).json({ message: 'All fields are required' });
      }

      const book = bookService.createBook(title, author, genreId, quantity);
      res.status(201).json(book);
    } catch (error) {
      if (error.message === 'Genre not found') {
        return res.status(404).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async updateBook(req, res) {
    try {
      const { id } = req.params;
      const { title, author, genreId, quantity } = req.body;

      const book = bookService.updateBook(id, title, author, genreId, quantity);
      res.json(book);
    } catch (error) {
      if (error.message === 'Book not found') {
        return res.status(404).json({ message: error.message });
      }
      if (error.message === 'Genre not found') {
        return res.status(404).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async deleteBook(req, res) {
    try {
      const { id } = req.params;
      bookService.deleteBook(id);
      res.status(204).send();
    } catch (error) {
      if (error.message === 'Book not found') {
        return res.status(404).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = new BookController();