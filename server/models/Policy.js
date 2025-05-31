const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Policy = sequelize.define("Policy", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  category: DataTypes.STRING,
  status: DataTypes.STRING,
  owner: DataTypes.STRING,
});

module.exports = Policy;
