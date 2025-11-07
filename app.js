const express = require('express');
const bodyParser = require('body-parser');
const pool = require('./db');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

// Home - Form Page
app.get('/', (req, res) => {
  res.render('form', { student: null });
});

// Submit Form
app.post('/submit', async (req, res) => {
  try {
    const { name, email, course } = req.body;
    await pool.query(
      'INSERT INTO students (name, email, course) VALUES ($1, $2, $3)',
      [name, email, course]
    );
    res.render('success', { message: 'Form submitted successfully!' });
  } catch (err) {
    console.error('Error inserting data:', err.message);
    res.render('success', { message: 'Error while submitting form!' });
  }
});

// Edit Form
app.get('/edit/:id', async (req, res) => {
  const result = await pool.query('SELECT * FROM students WHERE id=$1', [req.params.id]);
  res.render('form', { student: result.rows[0] });
});

// Update Form
app.post('/update/:id', async (req, res) => {
  const { name, email, course } = req.body;
  await pool.query(
    'UPDATE students SET name=$1, email=$2, course=$3 WHERE id=$4',
    [name, email, course, req.params.id]
  );
  res.render('success', { message: 'Form updated successfully!' });
});

// View All Records
app.get('/records', async (req, res) => {
  const result = await pool.query('SELECT * FROM students ORDER BY id ASC');
  res.render('records', { students: result.rows });
});

// Download All Data
app.get('/download', async (req, res) => {
  const result = await pool.query('SELECT * FROM students ORDER BY id ASC');
  const csvData = result.rows.map(row => `${row.id},${row.name},${row.email},${row.course}`).join('\n');
  const filePath = './students.csv';
  fs.writeFileSync(filePath, 'id,name,email,course\n' + csvData);
  res.download(filePath);
});

app.listen(port, '0.0.0.0', () => console.log(`🚀 Server running on http://0.0.0.0:${port}`));
