require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'simple_sheet',
});

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS sheet_rows (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) DEFAULT '',
      email VARCHAR(255) DEFAULT '',
      notes TEXT
    )
  `);
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/rows', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT name, email, notes FROM sheet_rows ORDER BY id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/rows', async (req, res) => {
  const rows = Array.isArray(req.body.rows) ? req.body.rows : [];
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query('TRUNCATE TABLE sheet_rows');
    for (const row of rows) {
      if (row.name || row.email || row.notes) {
        await conn.query(
          'INSERT INTO sheet_rows (name, email, notes) VALUES (?, ?, ?)',
          [row.name || '', row.email || '', row.notes || '']
        );
      }
    }
    await conn.commit();
    res.json({ ok: true });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

const port = Number(process.env.PORT || 3000);
initDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error('Database initialization failed:', err.message);
    process.exit(1);
  });
