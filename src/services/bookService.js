const Book = require('../models/book');
const { Op } = require('sequelize');

async function getAllBooks(filters) {
  const {
    title,
    author,
    page = 1,
    limit = 10
  } = filters;

  const offset = (page - 1) * limit;

  const where = {};

  // filter by title (case-insensitive)
  if (title) {
    where.title = {
      [Op.iLike]: `%${title}%`
    };
  }

  // filter by author (case-insensitive)
  if (author) {
    where.author = {
      [Op.iLike]: `%${author}%`
    };
  }

  // count total data
  const total = await Book.count({ where });

  // fetch data
  const books = await Book.findAll({
    where,
    limit: parseInt(limit),
    offset: parseInt(offset),
    order: [['created_at', 'DESC']]
  });

  // available = stock > 0
  const dataWithStatus = books.map(book => ({
    ...book.toJSON(),
    available: book.stock > 0
  }));

  return {
    data: dataWithStatus,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / limit)
    }
  };
}

module.exports = {
  getAllBooks
};
