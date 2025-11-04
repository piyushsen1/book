import express from "express";
import mongoose from "mongoose";
import Book from "./model/model.js";
import data from "./data.js";
import cors from "cors";
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());
const conn = mongoose.connect("mongodb://localhost:27017");
conn.then(() => {
    console.log("Connected to MongoDB");
}).then((err) => {
    console.log("Error connecting to MongoDB: " + err);
});
app.get("/", (req, res) => {
    res.send(
        data
    );

});

app.get("/books", async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    }
    catch {
        res.status(201).json({ message: "not able to fetch books" });
    }
});

app.post("/books", async (req, res) => {
    const { title, author, genre, price, publicationYear } = req.body;
    const Book = new Book({
        title,
        author, genre, price, publicationYear
    });
})

app.put("/books/:id", async (req, res) => {
    const { id } = req.params;
    const { title, author, genre, price, publicationYear } = req.body;
    try {
        const updatedBook = await Book.findByIdAndUpdate(id, { title, author, genre, price, publicationYear }, { new: true });
    }
    catch {
        console.log("Error updating book");
    }
});

app.delete("/books/:id", async (req, res) => {
    const { id } = req.params;
    try {
        await Book.findByIdAndDelete(id);
    }
    catch {
        console.log("Error deleting book");
    }
});

app.listen(PORT, () => {
    console.log("Server is running on port " + PORT)
})

