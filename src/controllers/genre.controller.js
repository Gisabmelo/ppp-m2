const genreService = require('../services/genre.service');

class GenreController {
  async getAllGenres(req, res) {
    try {
      const genres = genreService.getAllGenres();
      res.json(genres);
    } catch (error) {
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getGenreById(req, res) {
    try {
      const { id } = req.params;
      const genre = genreService.getGenreById(id);
      res.json(genre);
    } catch (error) {
      if (error.message === 'Genre not found') {
        return res.status(404).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async createGenre(req, res) {
    try {
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({ message: 'Name is required' });
      }

      const genre = genreService.createGenre(name);
      res.status(201).json(genre);
    } catch (error) {
      if (error.message === 'Genre already exists') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async updateGenre(req, res) {
    try {
      const { id } = req.params;
      const { name } = req.body;

      const genre = genreService.updateGenre(id, name);
      res.json(genre);
    } catch (error) {
      if (error.message === 'Genre not found') {
        return res.status(404).json({ message: error.message });
      }
      if (error.message === 'Genre name already exists') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async deleteGenre(req, res) {
    try {
      const { id } = req.params;
      genreService.deleteGenre(id);
      res.status(204).send();
    } catch (error) {
      if (error.message === 'Genre not found') {
        return res.status(404).json({ message: error.message });
      }
      if (error.message === 'Cannot delete genre: it is being used by books') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = new GenreController();