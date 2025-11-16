// auth_users.js
const express = require("express");
const jwt = require("jsonwebtoken");
const books = require("./booksdb.js");
const { users } = require("./general.js");

const authenticated = express.Router();

const SECRET = "verySecretKey"; // for demo; use env variable in real apps

/**
 * Middleware: verify token and attach username to req
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // "Bearer <token>"

  if (!token) return res.status(401).json({ message: "Token required" });

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.username = user.username;
    next();
  });
}

/**
 * Task 7: Login as a Registered user - POST /customer/login
 * body: { username, password }
 * response: { token }
 */
authenticated.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ username }, SECRET, { expiresIn: "1h" });
  return res.json({ message: "Login successful", token });
});

/**
 * Task 8: Add/Modify a book review.
 * PUT /customer/review/:isbn
 * body: { review }
 */
authenticated.put("/review/:isbn", authenticateToken, (req, res) => {
  const isbn = req.params.isbn;
  const { review } = req.body;
  const username = req.username;

  const book = books[isbn];
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (!book.reviews) {
    book.reviews = {};
  }

  // Add or modify review for this user
  book.reviews[username] = review;

  return res.json({
    message: "Review added/updated successfully",
    reviews: book.reviews,
  });
});

/**
 * Task 9: Delete book review added by that particular user
 * DELETE /customer/review/:isbn
 */
authenticated.delete("/review/:isbn", authenticateToken, (req, res) => {
  const isbn = req.params.isbn;
  const username = req.username;

  const book = books[isbn];
  if (!book || !book.reviews || !book.reviews[username]) {
    return res
      .status(404)
      .json({ message: "Review by this user not found for this book" });
  }

  delete book.reviews[username];

  return res.json({
    message: "Review deleted successfully",
    reviews: book.reviews,
  });
});

module.exports.authenticated = authenticated;
