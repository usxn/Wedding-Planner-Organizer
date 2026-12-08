const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'sql.freedb.tech',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'u_6s4g3B',
  password: process.env.DB_PASSWORD || 'ttXaHDP01MaR',
  database: process.env.DB_NAME || 'freedb_SBfpyqQo',
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
  connectTimeout: 10000
});

// Verify FreeDB MySQL connection on server startup
(async () => {
  try {
    const conn = await pool.getConnection();
    console.log('Connected to FreeDB MySQL database:', process.env.DB_NAME || 'freedb_SBfpyqQo');
    conn.release();
  } catch (err) {
    console.error('FreeDB MySQL connection warning (falling back until available):', err.message);
  }
})();

module.exports = pool;