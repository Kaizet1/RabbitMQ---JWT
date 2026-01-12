const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const app = express();
const PORT = 3000;

// secret key dùng để ký JWT
const SECRET_KEY = 'mysecretkey123';

// parse JSON body
app.use(bodyParser.json());

// "Cơ sở dữ liệu" tạm thời lưu user trong bộ nhớ
const users = [];

/**
 * REGISTER
 * POST /register
 * Body: { "username": "user1", "password": "1234" }
 */
app.post('/register', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) return res.status(400).json({ message: 'Username and password required' });

    const existingUser = users.find(u => u.username === username);
    if (existingUser) return res.status(400).json({ message: 'Username already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    users.push({ username, password: hashedPassword });

    // tạo JWT
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });

    res.json({ message: 'User registered', token });
});

/**
 * LOGIN
 * POST /login
 * Body: { "username": "user1", "password": "1234" }
 */
app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username);
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });

    res.json({ message: 'Login successful', token });
});

/**
 * VERIFY TOKEN
 * GET /protected
 * Header: Authorization: Bearer <token>
 */
app.get('/protected', (req, res) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ message: 'No token provided' });

    const token = authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Token missing' });

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        res.json({ message: 'Protected data access granted', user: decoded.username });
    } catch (err) {
        res.status(401).json({ message: 'Invalid or expired token' });
    }
});

app.listen(PORT, () => {
    console.log(`JWT Auth server running at http://localhost:${PORT}`);
});
