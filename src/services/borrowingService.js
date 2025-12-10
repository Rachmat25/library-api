const Borrowing = require('../models/borrowing');
const Book = require('../models/book');

// CREATE BORROWING WITH VALIDATION
async function createBorrowing(data) {
  const { book_id, member_id } = data;

  const t = await Borrowing.sequelize.transaction();

  try {
    // 1. Cek limit 3
    const activeCount = await Borrowing.count({
      where: { member_id, status: 'BORROWED' },
      transaction: t
    });

    if (activeCount >= 3) {
      throw new Error("Member already has 3 active borrowings");
    }

    // 2. Check book stock
    const book = await Book.findByPk(book_id, { transaction: t });
    if (!book) throw new Error("Book not found");

    if (book.stock <= 0) {
      throw new Error("Book is out of stock");
    }

    // 3. Create borrowing
    const borrowing = await Borrowing.create({
      ...data,
      borrow_date: new Date(),
      status: "BORROWED"
    }, { transaction: t });

    // 4. Decrease stock
    await book.update({
      stock: book.stock - 1
    }, { transaction: t });

    await t.commit();
    return borrowing;

  } catch (err) {
    await t.rollback();
    throw err;
  }
}

module.exports = {
  createBorrowing
};
