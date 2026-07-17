// routes/foods.js
// -----------------------------------------------------------
// All API endpoints related to individual food items.
// Mounted in server.js at:  /api/foods
// -----------------------------------------------------------

const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/foods
// Returns every food item across all shops, joined with shop name.
// Supports optional ?search= , ?category= and ?type= (Veg / Non-Veg) filters.
router.get('/', async (req, res) => {
    try {
        const { search, category, type } = req.query;

        let sql = `
            SELECT foods.*, shops.name AS shop_name, shops.area AS shop_area
            FROM foods
            JOIN shops ON foods.shop_id = shops.id
            WHERE 1=1
        `;
        const params = [];

        if (search) {
            sql += ' AND (foods.name LIKE ? OR foods.description LIKE ?)';
            const term = `%${search}%`;
            params.push(term, term);
        }

        if (category) {
            sql += ' AND foods.category = ?';
            params.push(category);
        }

        if (type) {
            sql += ' AND foods.food_type = ?';
            params.push(type);
        }

        sql += ' ORDER BY foods.is_special DESC, foods.name ASC';

        const [rows] = await pool.query(sql, params);
        res.json({ success: true, count: rows.length, data: rows });
    } catch (err) {
        console.error('Error fetching foods:', err.message);
        res.status(500).json({ success: false, message: 'Server error while fetching foods' });
    }
});

// GET /api/foods/specials
// Returns only the "chef's special" items, used on the homepage.
router.get('/specials', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT foods.*, shops.name AS shop_name
            FROM foods
            JOIN shops ON foods.shop_id = shops.id
            WHERE foods.is_special = 1
        `);
        res.json({ success: true, count: rows.length, data: rows });
    } catch (err) {
        console.error('Error fetching specials:', err.message);
        res.status(500).json({ success: false, message: 'Server error while fetching specials' });
    }
});

// GET /api/foods/:id
// Returns a single food item's details.
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT foods.*, shops.name AS shop_name, shops.address AS shop_address, shops.phone AS shop_phone
            FROM foods
            JOIN shops ON foods.shop_id = shops.id
            WHERE foods.id = ?
        `, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Food item not found' });
        }

        res.json({ success: true, data: rows[0] });
    } catch (err) {
        console.error('Error fetching food item:', err.message);
        res.status(500).json({ success: false, message: 'Server error while fetching food item' });
    }
});

module.exports = router;
