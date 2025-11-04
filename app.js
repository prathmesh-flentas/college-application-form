const express = require('express');
const bodyParser = require('body-parser');
const pool = require('./db');
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// Home - Form Page
app.get('/', (req, res) => {
  res.render('form');
});

// Submit Form
app.post('/submit', async (req, res) => {
  const { name, email, course } = req.body;
  await pool.query('INSERT INTO students (name, email, course) VALUES ($1, $2, $3)', [name, email, course]);
  res.render('success', { message: 'Form submitted successfully!' });
});

// Edit Form
app.get('/edit/:id', async (req, res) => {
  const result = await pool.query('SELECT * FROM students WHERE id=$1', [req.params.id]);
  res.render('form', { student: result.rows[0] });
});

app.post('/update/:id', async (req, res) => {
  const { name, email, course } = req.body;
  await pool.query('UPDATE students SET name=$1, email=$2, course=$3 WHERE id=$4', [name, email, course, req.params.id]);
  res.render('success', { message: 'Form updated successfully!' });
});

// Download All Data
app.get('/download', async (req, res) => {
  const result = await pool.query('SELECT * FROM students');
  console.log('All Students:', result.rows);
  res.render('success', { message: 'Data printed in console!' });
});

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
