const express = require('express');
const path = require('path');
const cors = require('cors');
const bcrypt = require('bcrypt');
const db = require('./utils/database');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password || password.length < 8) {
            return res.status(400).json({
                message: 'Enter valid details and a password of 8 or more characters'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await db.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name, email, hashedPassword]
        );

        res.status(201).json({
            message: 'Account created successfully!'
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        console.error(error);
        res.status(500).json({ message: 'Signup failed' });
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});