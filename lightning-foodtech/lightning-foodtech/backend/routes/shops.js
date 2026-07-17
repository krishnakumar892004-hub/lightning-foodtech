// routes/shops.js
// -----------------------------------------------------------
// All API endpoints related to food shops.
// Mounted in server.js at:  /api/shops
// -----------------------------------------------------------

const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/shops
// Returns every shop. Supports optional ?search= and ?area= query filters.
router.get('/', async (req, res) => {
    try {
        const { search, area } = req.query;

        let sql = 'SELECT * FROM shops WHERE 1=1';
        const params = [];

        if (search) {
            sql += ' AND (name LIKE ? OR speciality LIKE ? OR tagline LIKE ?)';
            const term = `%${search}%`;
            params.push(term, term, term);
        }

        if (area) {
            sql += ' AND area = ?';
            params.push(area);
        }

        sql += ' ORDER BY rating DESC';

        const [rows] = await pool.query(sql, params);
        res.json({ success: true, count: rows.length, data: rows });
    } catch (err) {
        console.error('Error fetching shops:', err.message);
        res.status(500).json({ success: false, message: 'Server error while fetching shops' });
    }
});

// GET /api/shops/:id
// Returns a single shop's details.
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM shops WHERE id = ?', [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Shop not found' });
        }

        res.json({ success: true, data: rows[0] });
    } catch (err) {
        console.error('Error fetching shop:', err.message);
        res.status(500).json({ success: false, message: 'Server error while fetching shop' });
    }
});

// GET /api/shops/:id/foods
// Returns every food item that belongs to one shop.
router.get('/:id/foods', async (req, res) => {
    try {
        const [shopRows] = await pool.query('SELECT id FROM shops WHERE id = ?', [req.params.id]);
        if (shopRows.length === 0) {
            return res.status(404).json({ success: false, message: 'Shop not found' });
        }

        const [foodRows] = await pool.query('SELECT * FROM foods WHERE shop_id = ?', [req.params.id]);
        res.json({ success: true, count: foodRows.length, data: foodRows });
    } catch (err) {
        console.error('Error fetching foods for shop:', err.message);
        res.status(500).json({ success: false, message: 'Server error while fetching foods' });
    }
});

module.exports = router;
