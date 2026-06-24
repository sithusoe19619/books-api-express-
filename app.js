let books = [
  { id: 1, title: "The Pragmatic Programmer", author: "David Thomas", genre: "Tech", available: true },
  { id: 2, title: "Educated", author: "Tara Westover", genre: "Memoir", available: true },
  { id: 3, title: "Dune", author: "Frank Herbert", genre: "Sci-Fi", available: false },
  { id: 4, title: "Sapiens", author: "Yuval Noah Harari", genre: "History", available: true },
  { id: 5, title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction", available: true },
];

let nextId = 6; // use this for any new book you create

//Create (post)
//Read   (get)
//Update (patch)
//Delete (delete)

const express = require("express")
const app = express();
const PORT = 8080

app.use(express.json())

app.get("/", (req, res) => res.send("Books API is running"))

app.listen(PORT, () => console.log(`Server running on port ${PORT}`))

app.get("/api/books", (req, res) => res.json(books))