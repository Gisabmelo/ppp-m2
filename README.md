# Personal Library Management API

This is a RESTful API for managing a personal library. The API allows users to manage their book collection, track reading progress, and organize books by genre.

## Features

- User (Reader) Authentication
- Book Management
- Genre Management
- Reading Progress Tracking
- Swagger Documentation

## Tech Stack

- Node.js
- Express.js
- JWT for Authentication
- Swagger UI for API Documentation
- In-memory Database

## Project Structure

```
src/
├── controllers/    # Request handlers
├── models/        # Data models
├── routes/        # API routes
├── services/      # Business logic
├── middleware/    # Authentication middleware
└── docs/         # Swagger documentation
```

## Getting Started

1. Clone the repository
```bash
git clone https://github.com/Gisabmelo/ppp-m2.git
cd ppp-m2
```

2. Install dependencies
```bash
npm install
```

3. Start the server
```bash
npm run dev
```

The API will be available at `http://localhost:3000`
Swagger documentation will be available at `http://localhost:3000/api-docs`

## API Endpoints

### Authentication
- POST /api/auth/register - Register a new reader
- POST /api/auth/login - Login as a reader

### Books
- GET /api/books - Get all books
- POST /api/books - Add a new book
- GET /api/books/:id - Get book details
- PUT /api/books/:id - Update book details
- DELETE /api/books/:id - Delete a book

### Genres
- GET /api/genres - Get all genres
- POST /api/genres - Add a new genre
- GET /api/genres/:id - Get genre details
- PUT /api/genres/:id - Update genre
- DELETE /api/genres/:id - Delete genre

### Reading Progress
- GET /api/reading-progress - Get reading progress
- POST /api/reading-progress - Add reading progress
- GET /api/reading-progress/:id - Get specific progress
- PUT /api/reading-progress/:id - Update progress
- DELETE /api/reading-progress/:id - Delete progress

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. To access protected endpoints, you need to:

1. Register as a reader or login with existing credentials
2. Include the received JWT token in the Authorization header:
   `Authorization: Bearer <your_token_here>`

## License

ISC