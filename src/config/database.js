const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('db_library', 'postgres', 'postgres', {
  host: 'localhost',
  dialect: 'postgres',
  logging: false, // biar log SQL tidak terlalu ramai
});

module.exports = sequelize;
