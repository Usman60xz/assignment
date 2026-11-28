## Express Assignment

## Project Description

This project is a simple Student Registration API built using Node.js and Express.js.

It allows users to:

- Visit the home page.
- Register students by sending their full name, email, and course.

## Technologies Used

- Node.js
- Express.js
- Thunder Client

## Installation

1. Install dependencies:

   `npm install`

2. Start the server:

   `node server.js`

3. Open:

   `http://localhost:3000`

## API Routes

### GET /

Returns a welcome message.

### POST /register

Accepts student information:

- fullName
- email
- course

Returns a registration success message.

## Testing

The POST requests were tested using Thunder Client.
