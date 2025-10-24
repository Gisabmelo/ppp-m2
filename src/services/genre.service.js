const { v4: uuidv4 } = require('uuid');
const { Genre, storage } = require('../models');

class GenreService {
  getAllGenres() {
    return Array.from(storage.genres.values());
  }

  getGenreById(id) {
    const genre = storage.genres.get(id);
    if (!genre) {
      throw new Error('Genre not found');
    }
    return genre;
  }

  createGenre(name) {
    const existingGenre = Array.from(storage.genres.values()).find(
      (genre) => genre.name.toLowerCase() === name.toLowerCase()
    );

    if (existingGenre) {
      throw new Error('Genre already exists');
    }

    const newGenre = new Genre(uuidv4(), name);
    storage.genres.set(newGenre.id, newGenre);
    return newGenre;
  }

  updateGenre(id, name) {
    if (!storage.genres.has(id)) {
      throw new Error('Genre not found');
    }

    const existingGenre = Array.from(storage.genres.values()).find(
      (genre) => genre.name.toLowerCase() === name.toLowerCase() && genre.id !== id
    );

    if (existingGenre) {
      throw new Error('Genre name already exists');
    }

    const genre = storage.genres.get(id);
    const updatedGenre = new Genre(id, name || genre.name);
    storage.genres.set(id, updatedGenre);
    return updatedGenre;
  }

  deleteGenre(id) {
    if (!storage.genres.has(id)) {
      throw new Error('Genre not found');
    }

    // Check if any books use this genre
    const booksWithGenre = Array.from(storage.books.values()).find(
      (book) => book.genreId === id
    );

    if (booksWithGenre) {
      throw new Error('Cannot delete genre: it is being used by books');
    }

    storage.genres.delete(id);
  }
}

module.exports = new GenreService();