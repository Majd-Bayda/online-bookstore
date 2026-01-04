const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all books
router.get("/", (req, res) => {
  db.query("SELECT * FROM books", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Get one book
router.get("/:id", (req, res) => {
  const id = req.params.id;
  db.query("SELECT * FROM books WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results[0]);
  });
});

// Add book
router.post("/", (req, res) => {
  const { title, author, price } = req.body;
  db.query(
    "INSERT INTO books (title, author, price) VALUES (?, ?, ?)",
    [title, author, price],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Book added" });
    }
  );
});

// Update book
router.put("/:id", (req, res) => {
  const id = req.params.id;
  const { title, author, price } = req.body;
  db.query(
    "UPDATE books SET title=?, author=?, price=? WHERE id=?",
    [title, author, price, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Book updated" });
    }
  );
});

// Delete book
router.delete("/:id", (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM books WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Book deleted" });
  });
});

module.exports = router;
