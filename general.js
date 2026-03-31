const axios = require('axios');

const BASE_URL = "http://localhost:3000";

// Task 10: Get all books (Async/Await)
async function getAllBooks() {
    try {
        const response = await axios.get(`${BASE_URL}/books`);
        return response.data;
    } catch (error) {
        return { error: "Error fetching all books" };
    }
}

// Task 11: Get book by ISBN (Promises)
function getBookByISBN(isbn) {
    return axios.get(`${BASE_URL}/books/isbn/${isbn}`)
        .then(response => response.data)
        .catch(error => ({ error: "Error fetching book by ISBN" }));
}

// Task 12: Get books by Author (Async/Await)
async function getBooksByAuthor(author) {
    try {
        const response = await axios.get(
            `${BASE_URL}/books/author/${encodeURIComponent(author)}`
        );
        return response.data;
    } catch (error) {
        return { error: "Error fetching books by author" };
    }
}

// Task 13: Get books by Title (Async/Await)
async function getBooksByTitle(title) {
    try {
        const response = await axios.get(
            `${BASE_URL}/books/title/${encodeURIComponent(title)}`
        );
        return response.data;
    } catch (error) {
        return { error: "Error fetching books by title" };
    }
}

// Export functions
module.exports = {
    getAllBooks,
    getBookByISBN,
    getBooksByAuthor,
    getBooksByTitle
};
