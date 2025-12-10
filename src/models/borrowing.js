const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Book = require('./book');
const Member = require('./member');

const Borrowing = sequelize.define('Borrowing', {
  id: {
    type: DataTypes.UUID,
    defaultValue: Sequelize.literal("gen_random_uuid()"),
    primaryKey: true,
  },
  borrow_date: { type: DataTypes.DATEONLY, allowNull: false },
  return_date: { type: DataTypes.DATEONLY, allowNull: true },
  status: {
    type: DataTypes.ENUM('BORROWED', 'RETURNED'),
    defaultValue: 'BORROWED',
  }
}, {
  tableName: 'borrowings',
  timestamps: true,
  underscored: true
});

// Relations
Borrowing.belongsTo(Book, { foreignKey: 'book_id' });
Borrowing.belongsTo(Member, { foreignKey: 'member_id' });

module.exports = Borrowing;
