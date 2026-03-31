// index.js
const express = require('express');
const bodyParser = require('body-parser');
const routes = require('./routes');
const { books } = require('./data'); // for async/await & Promise examples

const app = express();
app.use(bodyParser.json());

// Root route
app.get('/', (req, res) => {
    res.send("Welcome to the Bookstore Management System API!");
});

// Use routes from routes.js (Tasks 1–7)
app.use('/', routes);

// -----------------------------
// Task 10–13: Async/Await & Promises examples
// -----------------------------

// Task 10: Get all books using async/await (simulate async call)
app.get('/async-books', async (req, res) => {
    try {
        const allBooks = await new Promise((resolve) =>
            setTimeout(() => resolve(books), 500)
        );
        res.json(allBooks);
    } catch (err) {
        res.status(500).send(err);
    }
});

// Task 11: Get book by ISBN using Promises
app.get('/promise-isbn/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    new Promise((resolve, reject) => {
        const book = books.find(b => b.isbn === isbn);
        if (book) resolve(book);
        else reject("Book not found!");
    })
    .then(book => res.json(book))
    .catch(err => res.status(404).send(err));
});

// Task 12: Get books by Author using Promises
app.get('/promise-author/:author', (req, res) => {
    const author = req.params.author;
    new Promise((resolve, reject) => {
        const filtered = books.filter(b => b.author.toLowerCase() === author.toLowerCase());
        if (filtered.length) resolve(filtered);
        else reject("No books found for this author!");
    })
    .then(result => res.json(result))
    .catch(err => res.status(404).send(err));
});

// Task 13: Get books by Title using Promises
app.get('/promise-title/:title', (req, res) => {
    const title = req.params.title;
    new Promise((resolve, reject) => {
        const filtered = books.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));
        if (filtered.length) resolve(filtered);
        else reject("No books found with this title!");
    })
    .then(result => res.json(result))
    .catch(err => res.status(404).send(err));
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));