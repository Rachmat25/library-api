const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Member = sequelize.define('Member', {
  id: {
    type: DataTypes.UUID,
    defaultValue: Sequelize.literal("gen_random_uuid()"),
    primaryKey: true,
  },

  name: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },

  email: { 
    type: DataTypes.STRING, 
    allowNull: false, 
    unique: true,
    validate: {
      isEmail: {
        msg: "Invalid email format"
      }
    }
  },

  phone: { 
    type: DataTypes.STRING, 
    allowNull: false,
    validate: {
      isNumeric: {
        msg: "Phone must contain only numbers"
      },
      len: {
        args: [8, 15],
        msg: "Phone must be 8–15 digits"
      }
    }
  },

  address: { 
    type: DataTypes.TEXT, 
    allowNull: false 
  },

}, {
  tableName: 'members',
  timestamps: true,
  underscored: true
});

module.exports = Member;
