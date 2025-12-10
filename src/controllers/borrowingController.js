const borrowingService = require('../services/borrowingService');
const Borrowing = require('../models/borrowing');
const Book = require('../models/book');

// CREATE BORROWING
exports.createBorrowing = async (req, res) => {
  try {
    const borrowing = await borrowingService.createBorrowing(req.body);
    res.status(201).json(borrowing);

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// RETURN BORROWING
exports.returnBorrowing = async (req, res) => {
  const t = await Borrowing.sequelize.transaction();

  try {
    const borrowing = await Borrowing.findByPk(req.params.id, { transaction: t });
    if (!borrowing) return res.status(404).json({ error: "Borrowing not found" });

    if (borrowing.status === "RETURNED") {
      return res.status(400).json({ error: "Already returned" });
    }

    // Update borrowing
    await borrowing.update({
      status: "RETURNED",
      return_date: new Date()
    }, { transaction: t });

    // Update stock
    const book = await Book.findByPk(borrowing.book_id, { transaction: t });
    if (book) {
      await book.update({
        stock: book.stock + 1
      }, { transaction: t });
    }

    await t.commit();
    res.json(borrowing);

  } catch (err) {
    await t.rollback();
    res.status(400).json({ error: err.message });
  }
};


// GET MEMBER BORROWINGS
const { Op } = require("sequelize");
exports.getMemberBorrowings = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;

    let where = { member_id: req.params.id };
    if (status) {
      where.status = status.toUpperCase();
    }

    const { rows, count } = await Borrowing.findAndCountAll({
      where,
      include: [Book],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit)
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getAllBorrowings = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;

    let where = {};
    if (status) {
      where.status = status.toUpperCase(); // BORROWED or RETURNED
    }

    const { rows, count } = await Borrowing.findAndCountAll({
      where,
      include: [Book],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["createdAt", "DESC"]]
    });

    res.json({
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit)
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



