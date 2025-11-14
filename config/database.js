const { Sequelize } = require('sequelize');
require('dotenv').config();

// Provide sensible defaults so the app can run locally without env vars.
const DB_HOST = process.env.DB_HOST 
const DB_PORT = process.env.DB_PORT 
const DB_NAME = process.env.DB_NAME 
const DB_USER = process.env.DB_USER 
const DB_PASS = process.env.DB_PASS 

// Debug: print resolved DB configuration so we can verify dotenv / env overrides
console.log('DB config ->', {
  DB_HOST,
  DB_PORT,
  DB_NAME,
  DB_USER,
  DB_PASS: DB_PASS ? '******' : '(empty)'
});

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: 'mysql',
  logging: false,
});

module.exports = sequelize;
