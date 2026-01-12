// server.js
const express = require('express');
const cors = require('cors');
const connectDatabase = require('./config/db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDatabase();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use('/auth', require('./routes/auth'));
app.use('/api', require('./routes/api'));
app.use('/admin', require('./routes/admin'));

app.get('/', (req, res) => {
    res.json({ message: 'Open API Data Laboratorium - Ready!' });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});