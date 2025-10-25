const bookService = require('../services/book.service');

class BookController {

  async getAllBooks(req, res) {
    try {
      const books = bookService.getAllBooks();
      res.json({
        status: 'success',
        data: books
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  }

  async getBookById(req, res) {
    try {
      const { id } = req.params;
      const book = bookService.getBookById(id);
      res.json({
        status: 'success',
        data: book
      });
    } catch (error) {
      if (error.message === 'Book not found') {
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

  async createBook(req, res) {
    try {
      const { name, author, genre, totalQuantity } = req.body;

      if (!name || !author || !genre || totalQuantity === undefined) {
        return res.status(400).json({
          status: 'error',
          message: 'All fields are required: name, author, genre, totalQuantity'
        });
      }

      if (totalQuantity < 0) {
        return res.status(400).json({
          status: 'error',
          message: 'Total quantity cannot be negative'
        });
      }

      const book = bookService.createBook(name, author, genre, totalQuantity);
      res.status(201).json({
        status: 'success',
        data: book
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  }

  async updateBook(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;

      if (updates.totalQuantity !== undefined && updates.totalQuantity < 0) {
        return res.status(400).json({
          status: 'error',
          message: 'Total quantity cannot be negative'
        });
      }

      const book = bookService.updateBook(id, updates);
      res.json({
        status: 'success',
        data: book
      });
    } catch (error) {
      if (error.message === 'Book not found') {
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

  async deleteBook(req, res) {
    try {
      const { id } = req.params;
      bookService.deleteBook(id);
      res.status(204).send();
    } catch (error) {
      if (error.message === 'Book not found') {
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

module.exports = new BookController();