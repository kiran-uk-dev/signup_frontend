const mysql = require('mysql2/promise');
const Module = require('node:module');
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'signup_db'
});
module.exports = db;
