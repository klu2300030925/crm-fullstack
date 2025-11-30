
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let users = [
  { id: 1, username: 'admin', password: 'admin', name: 'Admin User', email: 'admin@example.com' }
];

let customers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '1234567890' }
];

// Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  // return basic user info (no password)
  res.json({ id: user.id, name: user.name, email: user.email });
});

// Get customers
app.get('/api/customers', (req, res) => {
  res.json(customers);
});

// Add customer
app.post('/api/customers', (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email required' });
  const id = customers.length ? Math.max(...customers.map(c => c.id)) + 1 : 1;
  const c = { id, name, email, phone: phone || '' };
  customers.push(c);
  res.status(201).json(c);
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
