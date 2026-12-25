require ('dotenv').config();
const express = require('express');
const cors = require('cors');
const {Pool} = require('pg');

const app = express();
app.use(express.json());
app.use(cors());

const pool = new Pool({
    user: process.env.DB_USER,
    host:process.env.DB_HOST,
    database:process.env.DB_NAME,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT,
});

app.get('/api/main', async (req , res) => {
    try {
        const result = await pool.query('SELECT * FROM test');
        res.json(result.rows); 
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});


