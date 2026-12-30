const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let books = [];

app.get("/", (req, res) => {
  res.json({ status: "ok", booksCount: books.length });
});

app.get("/books", (req, res) => {
  res.json(books);
});

app.post("/books", (req, res) => {
  if (Array.isArray(req.body)) {
    books = req.body;
    return res.json({ status: "saved", books });
  }
  const book = { id: Date.now().toString(), ...req.body };
  books.push(book);
  res.status(201).json(book);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
