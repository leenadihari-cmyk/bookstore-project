const axios = require('axios');

const BASE_URL = "http://localhost:3000";

// Task 10: Get all books (Async/Await)
async function getAllBooks() {
    try {
        const response = await axios.get(`${BASE_URL}/books`);
        console.log("All Books:");
        console.log(response.data);
    } catch (error) {
        console.error("Error fetching all books:", error.message);
    }
}

// Task 11: Get book by ISBN (Promises)
function getBookByISBN(isbn) {
    axios.get(`${BASE_URL}/books/isbn/${isbn}`)
        .then(response => {
            console.log(`Book with ISBN ${isbn}:`);
            console.log(response.data);
        })
        .catch(error => {
            console.error("Error fetching book by ISBN:", error.message);
        });
}

// Task 12: Get books by Author (Async/Await)
async function getBooksByAuthor(author) {
    try {
        const response = await axios.get(`${BASE_URL}/books/author/${encodeURIComponent(author)}`);
        console.log(`Books by Author (${author}):`);
        console.log(response.data);
    } catch (error) {
        console.error("Error fetching books by author:", error.message);
    }
}

// Task 13: Get books by Title (Async/Await)
async function getBooksByTitle(title) {
    try {
        const response = await axios.get(`${BASE_URL}/books/title/${encodeURIComponent(title)}`);
        console.log(`Books with Title (${title}):`);
        console.log(response.data);
    } catch (error) {
        console.error("Error fetching books by title:", error.message);
    }
}

// Call functions (for testing)
getAllBooks();
getBookByISBN("978-1");
getBooksByAuthor("John Doe");
getBooksByTitle("Node");

module.exports = {
    getAllBooks,
    getBookByISBN,
    getBooksByAuthor,
    getBooksByTitle
};
