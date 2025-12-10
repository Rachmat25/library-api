const express = require('express');
const router = express.Router();
const BorrowingController = require('../controllers/borrowingController');

// POST /api/borrowings
router.post('/', BorrowingController.createBorrowing);

// PUT /api/borrowings/:id/return
router.put('/:id/return', BorrowingController.returnBorrowing);

// GET /api/members/:id/borrowings
router.get('/member/:id', BorrowingController.getMemberBorrowings);

router.get('/', BorrowingController.getAllBorrowings);

module.exports = router;
