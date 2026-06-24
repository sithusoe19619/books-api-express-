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

app.get("/api/books", (req, res) => res.json(books));

app.get("/api/books/:id", (req, res) => {
    const id = Number(req.params.id)

    const book = books.find((book) => {
        return book.id === id
    })

    if (book) {
        res.json(book)
    }
    else {
        res.status(404).json({error: "Book not found"})
    }
})

app.post("/api/books", (req,res) => {
    const title = req.body.title
    const author = req.body.author
    const genre = req.body.genre

    const newBook = { 
        id: nextId,
        title: title, 
        author: author, 
        genre: genre, 
    }

    nextId = nextId + 1

    books.push(newBook)

    res.status(201).json(newBook)
})

app.patch("/api/books/:id", (req, res) => {
    const id = Number(req.params.id)

    const book = books.find((book) => {
        return book.id === id
    })

    if (book) {
        Object.assign(book, req.body)
        res.status(200).json(book)
    }
    else {
        res.status(404).send({error: "Book not found!"})
    }
})

app.delete("/api/books/:id" , (req, res) => {

    const id = Number(req.params.id)

    const bookIndex = books.findIndex((book) => {
        return book.id === id
    })

    if (bookIndex !== -1) {
        books.splice(bookIndex, 1)
        res.sendStatus(204)
    }
    else {
        res.status(404).json({error: "Book not found!"})
    }
})