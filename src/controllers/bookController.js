const Book = require('../models/book');
const bookService = require('../services/bookService');

// ==================== GET ALL (FILTER + PAGINATION) ====================

exports.getAllBooks = async (req, res) => {
  try {
    const filters = {
      title: req.query.title || null,
      author: req.query.author || null,
      page: req.query.page || 1,
      limit: req.query.limit || 10
    };

    const result = await bookService.getAllBooks(filters);
    res.json(result);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ==================== GET BY ID ====================

exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);

    if (!book) return res.status(404).json({ error: "Book not found" });

    res.json(book);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ==================== CREATE BOOK ====================

exports.createBook = async (req, res) => {
  try {
    const newBook = await Book.create(req.body);
    res.status(201).json(newBook);

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// ==================== UPDATE BOOK ====================

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });

    await book.update(req.body);
    res.json(book);

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// ==================== DELETE BOOK ====================

exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });

    await book.destroy();
    res.json({ message: 'Book deleted successfully' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
