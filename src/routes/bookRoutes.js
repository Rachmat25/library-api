const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// GET ALL
router.get('/', bookController.getAllBooks);

// GET ONE
router.get('/:id', bookController.getBookById);

// CREATE BOOK  ← TAMBAHKAN INI
router.post('/', bookController.createBook);

// UPDATE BOOK
router.put('/:id', bookController.updateBook);

// DELETE BOOK
router.delete('/:id', bookController.deleteBook);

module.exports = router;
