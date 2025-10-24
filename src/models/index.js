class Reader {
  constructor(id, name, email, password) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
  }
}

class Book {
  constructor(id, title, author, genreId, quantity) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.genreId = genreId;
    this.quantity = quantity;
  }
}

class Genre {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }
}

class ReadingProgress {
  constructor(id, readerId, bookId, isCompleted, completedDate = null) {
    this.id = id;
    this.readerId = readerId;
    this.bookId = bookId;
    this.isCompleted = isCompleted;
    this.completedDate = completedDate;
  }
}

// In-memory storage
const storage = {
  readers: new Map(),
  books: new Map(),
  genres: new Map(),
  readingProgress: new Map(),
};

module.exports = {
  Reader,
  Book,
  Genre,
  ReadingProgress,
  storage,
};