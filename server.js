const express = require('express');
const app = express();
const PORT = 8001;


// token rahasia (hardcode,atau bisa juga dari .env)
const TOKEN = 'mysecrettoken';

// Middleware sederhana untuk memeriksa bearer token
function authBearer(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'token tidak ditemukan' });
    }

    if (token !== TOKEN) {
        return res.status(403).json({ error: 'token salah atau tidak valid' });
    }

    next();
}

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

app.get('/api/about', (req, res) => {
  res.json([
    { id : 1, name: 'Andi', job: 'Senior Programmer' },
    { id : 2, name: 'Budi', job: 'Technical Report' },
    { id : 3, name: 'Cindy', job: 'Front-end Programmer' },
    { id : 4, name: 'Deli', job: 'UI/UX Designer' },
    { id : 5, name: 'Erlang', job: 'Marketing' }
  ]);
});

app.get('/api/payments', authBearer, (req, res) => {
    res.json([
        { id: 101, user: 'Andi', amount: 150000, status: 'success', method: 'Bank Transfer' },
        { id: 102, user: 'Budi', amount: 250000, status: 'pending', method: 'Credit Card' },
        { id: 103, user: 'Cici', amount: 50000, status: 'failed', method: 'E-Wallet' }
    ]);
});
