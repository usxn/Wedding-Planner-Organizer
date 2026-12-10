require('dotenv').config();
const mysql = require('mysql2');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'sql.freedb.tech',
  user: process.env.DB_USER || 'freedb_SBfpyqQo',
  password: process.env.DB_PASSWORD || 'ttXaHDP01MaR',
  database: process.env.DB_NAME || 'freedb_SBfpyqQo',
  port: Number(process.env.DB_PORT) || 3306,
  allowPublicKeyRetrieval: true,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

// Verify FreeDB MySQL connection on startup
pool.getConnection((err, connection) => {
  if (err) {
    console.warn('FreeDB MySQL connection warning (falling back until available):', err.message);
    return;
  }
  console.log('Connected to FreeDB MySQL database:', process.env.DB_NAME || 'freedb_SBfpyqQo');
  connection.release();
});

module.exports = pool;