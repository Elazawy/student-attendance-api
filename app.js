const express = require('express');
const dotenv = require('dotenv').config();
const mysql = require('mysql2');
const auth_router = require('./routes/auth.route')
const cors = require('cors');

const connection = mysql.createConnection({
    host: 'localhost',
    database: "collegue",
    user: "root",
    password: process.env.DB_PASSWORD,
})
const db = require('./db');               // <-- use new db module
const app = express();

app.use(cors());
app.use(express.json());
app.use('/auth', auth_router);
app.get('/', (req, res) => res.send('home'));

db.connect((err) => {
    if (err) {
        console.error('DB connect error:', err);
        return;
    }
    console.log('DB connected');
    app.listen(process.env.PORT || 3000, () => {
        console.log('Server listen on port', process.env.PORT || 3000);
    });
});

module.exports = db;
app.use(express.json())
app.use('/auth', auth_router);
app.get('/', (req, res) => {
    res.send("home")
})




