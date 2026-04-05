const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

console.log("PORT VALUE:", process.env.PORT);

app.get('/home', (req, res) => {
    res.json({ message: 'OK' });
});

app.listen(PORT, () => {
    console.log(`started the server on port ${PORT}`);
});