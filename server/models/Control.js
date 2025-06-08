const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Control = sequelize.define(
  "Control",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    owner: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("To Do", "In Progress", "Complete", "Overdue"),
      defaultValue: "To Do",
    },
    effectiveness: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    lastReview: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    tableName: "controls",
  }
);

module.exports = Control;
