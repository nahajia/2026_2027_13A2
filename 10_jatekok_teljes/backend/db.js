const mysql = require('mysql2/promise');
// MySQL kapcsolat
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'jatek13A'
});

module.exports = pool;

