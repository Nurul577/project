// general.js
const express = require("express");
const books = require("./booksdb.js");

let users = []; // { username, password }

const general = express.Router();

/**
 * Helper: check if user exists
 */
function isValid(username) {
  return users.some(u => u.username === username);
}

/**
 * Task 6: Register New user – POST /register
 * body: { username, password }
 */
general.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  if (isValid(username)) {
    return res.status(409).json({ message: "User already exists" });
  }

  users.push({ username, password });
  return res.status(201).json({ message: "User registered successfully" });
});

/**
 * Task 1: Get the book list available in the shop.
 * GET /books
 */
general.get("/books", (req, res) => {
  return res.json(books);
});

/**
 * Task 2: Get the books based on ISBN.
 * GET /isbn/:isbn
 */
general.get("/isbn/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  return res.json(book);
});

/**
 * Task 3: Get all books by Author.
 * GET /author/:author
 */
general.get("/author/:author", (req, res) => {
  const author = req.params.author;
  const result = Object.values(books).filter(
    (b) => b.author.toLowerCase() === author.toLowerCase()
  );

  if (result.length === 0) {
    return res.status(404).json({ message: "No books found for this author" });
  }

  return res.json(result);
});

/**
 * Task 4: Get all books based on Title
 * GET /title/:title
 */
general.get("/title/:title", (req, res) => {
  const title = req.params.title;
  const result = Object.values(books).filter(
    (b) => b.title.toLowerCase() === title.toLowerCase()
  );

  if (result.length === 0) {
    return res.status(404).json({ message: "No books found with this title" });
  }

  return res.json(result);
});

/**
 * Task 5: Get book Review.
 * GET /review/:isbn
 */
general.get("/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  return res.json(book.reviews || {});
});

module.exports.general = general;
module.exports.users = users;
