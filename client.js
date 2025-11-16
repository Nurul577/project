// client.js
const axios = require("axios");
const BASE = "http://localhost:3000";

async function getAllBooks(callback) {
  try {
    const response = await axios.get(`${BASE}/books`);
    callback(null, response.data);
  } catch (err) {
    callback(err);
  }
}

// usage:
getAllBooks((err, data) => {
  if (err) {
    console.error("Error getting all books:", err.message);
  } else {
    console.log("All books:", data);
  }
});
