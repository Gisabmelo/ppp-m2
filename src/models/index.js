class Reader {
  constructor(id, name, password) {
    this.id = id;
    this.name = name;
    this.password = password; // This will be hashed before storage
  }
}

class Book {
  constructor(id, name, author, genre, totalQuantity, readQuantity = 0) {
    this.id = id;
    this.name = name;
    this.author = author;
    this.genre = genre;
    this.totalQuantity = totalQuantity;
    this.readQuantity = readQuantity;
  }
}

class ReadingProgress {
  constructor(id, readerId, bookId, isRead = false, readDate = null) {
    this.id = id;
    this.readerId = readerId;
    this.bookId = bookId;
    this.isRead = isRead;
    this.readDate = readDate;
  }
}

// In-memory database storage
const storage = {
  readers: new Map(),
  books: new Map(),
  readingProgress: new Map()
};

module.exports = {
  Reader,
  Book,
  ReadingProgress,
  storage
};