// db.js
// -----------------------------------------------------------
// Creates and exports a MySQL connection pool.
// A "pool" is used (instead of a single connection) so the
// server can handle many requests at the same time without
// waiting for one connection to become free.
// -----------------------------------------------------------

require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'lightning_foodtech',
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Quick check on startup so it's obvious in the terminal whether
// the backend actually connected to MySQL or not.
(async () => {
    try {
        const connection = await pool.getConnection();
        console.log('✅  Connected to MySQL database:', process.env.DB_NAME || 'lightning_foodtech');
        connection.release();
    } catch (err) {
        console.error('❌  Could not connect to MySQL. Check your .env file and make sure MySQL is running.');
        console.error('   Error details:', err.message);
    }
})();

module.exports = pool;
