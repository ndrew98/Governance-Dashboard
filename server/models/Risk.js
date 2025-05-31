const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Risk = sequelize.define("Risk", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  severity: {
    type: DataTypes.STRING,
    allowNull: false, // e.g., Low, Medium, High
  },
  status: DataTypes.STRING,
  owner: DataTypes.STRING,
});

module.exports = Risk;
