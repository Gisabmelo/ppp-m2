# Personal Library Reading Progress API

A RESTful API for managing personal library reading progress, built with Express.js and JWT authentication.

## Features

- Reader registration and authentication
- Book management (CRUD operations)
- Reading progress tracking
- Automated book read quantity updates
- Swagger API documentation

## Project Structure

```
src/
├── controllers/    # Request handlers
├── middleware/    # Authentication middleware
├── models/        # Data models
├── resources/     # Swagger documentation
├── routes/        # API routes
├── services/      # Business logic
└── index.js       # Main application file
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Gisabmelo/ppp-m2.git
cd ppp-m2
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with the following content:
```
PORT=3000
JWT_SECRET=your-secret-key-here
```

## Running the Application

Development mode (with hot reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The API will be available at `http://localhost:3000`
Swagger documentation will be available at `http://localhost:3000/api-docs`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new reader
- `POST /api/auth/login` - Login and get JWT token

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book by ID
- `POST /api/books` - Create a new book
- `PUT /api/books/:id` - Update a book
- `DELETE /api/books/:id` - Delete a book

### Reading Progress
- `GET /api/reading-progress` - Get reader's reading progress
- `GET /api/reading-progress/:id` - Get specific reading progress
- `POST /api/reading-progress` - Create reading progress
- `PUT /api/reading-progress/:id` - Update reading progress
- `DELETE /api/reading-progress/:id` - Delete reading progress

## Authentication

All endpoints except `/api/auth/register` and `/api/auth/login` require authentication.

To authenticate requests, include the JWT token in the Authorization header:
```
Authorization: Bearer <your-token-here>
```

## Data Models

### Reader
- id (UUID)
- name (String)
- password (String, hashed)

### Book
- id (UUID)
- name (String)
- author (String)
- genre (String)
- totalQuantity (Number)
- readQuantity (Number)

### Reading Progress
- id (UUID)
- readerId (UUID)
- bookId (UUID)
- isRead (Boolean)
- readDate (Date)

## Error Handling

The API uses standard HTTP status codes and returns errors in the following format:
```json
{
  "status": "error",
  "message": "Error description"
}
```

Common status codes:
- 200: Success
- 201: Created
- 204: No Content
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 409: Conflict
- 500: Internal Server Error

## License

ISC