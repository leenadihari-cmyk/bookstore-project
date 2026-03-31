// routes.js
const express = require('express');
const router = express.Router();
const { books, users } = require('./data');

// -------------------
// Task 1–4: Get books
// -------------------

// Task 1: Get all books
router.get('/books', (req, res) => {
    res.json(books);
});

// Task 2: Get book by ISBN
router.get('/books/isbn/:isbn', (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book) res.json(book);
    else res.status(404).send("Book not found");
});

// Task 3: Get books by author
router.get('/books/author/:author', (req, res) => {
    const filtered = books.filter(b => b.author.toLowerCase() === req.params.author.toLowerCase());
    res.json(filtered);
});

// Task 4: Get books by title
router.get('/books/title/:title', (req, res) => {
    const filtered = books.filter(b => b.title.toLowerCase().includes(req.params.title.toLowerCase()));
    res.json(filtered);
});

// -------------------
// Task 5: Get book review
// -------------------
router.get('/books/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = books.find(b => b.isbn === isbn);
    if (!book) return res.status(404).send("Book not found");
    res.json(book.reviews || {});
});

// -------------------
// Task 6–7: User
// -------------------

// Task 6: Register new user
router.post('/register', (req, res) => {
    const { username, password } = req.body;
    if (users.find(u => u.username === username)) return res.status(400).send("User already exists");
    users.push({ username, password });
    res.send("User registered successfully");
});

// Task 7: Login
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (user) res.send("Login successful");
    else res.status(400).send("Invalid credentials");
});

// -------------------
// Task 8–9: Add / Modify / Delete Review
// -------------------

// Task 8: Add or modify a review
router.post('/books/review/:isbn', (req, res) => {
    const { username, review } = req.body;
    const isbn = req.params.isbn;

    const book = books.find(b => b.isbn === isbn);
    if (!book) return res.status(404).send("Book not found");

    if (!book.reviews) book.reviews = {};
    book.reviews[username] = review;
    res.send("Review added/modified successfully");
});

// Task 9: Delete a review
router.delete('/books/review/:isbn', (req, res) => {
    const { username } = req.body;
    const isbn = req.params.isbn;

    const book = books.find(b => b.isbn === isbn);
    if (!book || !book.reviews || !book.reviews[username]) return res.status(404).send("Review not found");

    delete book.reviews[username];
    res.send("Review deleted successfully");
});

module.exports = router;