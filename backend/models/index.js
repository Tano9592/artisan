
const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();
const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST,
  dialect: 'mysql',
  logging: false
});

const Category = sequelize.define('Category', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: DataTypes.STRING,
  slug: DataTypes.STRING
}, { tableName: 'categories', timestamps: false });

const Artisan = sequelize.define('Artisan', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: DataTypes.STRING,
  job: DataTypes.STRING,
  rating: DataTypes.FLOAT,
  city: DataTypes.STRING,
  email: DataTypes.STRING,
  phone: DataTypes.STRING,
  about: DataTypes.TEXT,
  imageUrl: DataTypes.STRING
}, { tableName: 'artisans', timestamps: false });

Artisan.belongsTo(Category, { foreignKey: 'category_id' });
Category.hasMany(Artisan, { foreignKey: 'category_id' });

module.exports = { sequelize, Category, Artisan };
