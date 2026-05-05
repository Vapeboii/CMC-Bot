const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
});

async function addMoney(userId, amount) {
    await pool.query(
        `INSERT INTO users (user_id, balance) VALUES ($1, $2)
         ON CONFLICT (user_id) DO UPDATE SET balance = users.balance + $2`,
        [userId, amount]
    );
}

async function getPayout(userId) {
    const result = await pool.query(
        'SELECT balance FROM users WHERE user_id = $1',
        [userId]
    );
    return result.rows.length > 0 ? parseFloat(result.rows[0].balance) : 0;
}

async function getUserData(userId) {
    const result = await pool.query(
        'SELECT user_id AS "userId", balance FROM users WHERE user_id = $1',
        [userId]
    );
    return result.rows.length > 0 ? result.rows[0] : null;
}

async function getAllUsers() {
    const result = await pool.query(
        'SELECT user_id AS "userId", balance FROM users WHERE balance > 0 ORDER BY balance DESC'
    );
    return result.rows;
}

async function getAllUsersTotal() {
    const result = await pool.query('SELECT COALESCE(SUM(balance), 0) AS total FROM users');
    return parseFloat(result.rows[0].total);
}

async function getAllClubsTotal() {
    const result = await pool.query(
        "SELECT COALESCE(SUM(balance), 0) AS total FROM clubs WHERE name != 'cerberus'"
    );
    return parseFloat(result.rows[0].total);
}

async function resetUser(userId) {
    const result = await pool.query(
        'UPDATE users SET balance = 0 WHERE user_id = $1',
        [userId]
    );
    return result.rowCount > 0;
}

async function resetAll() {
    await pool.query('UPDATE users SET balance = 0');
    await pool.query('UPDATE clubs SET balance = 0');
}

module.exports = {
    addMoney,
    getPayout,
    getUserData,
    getAllUsers,
    getAllUsersTotal,
    getAllClubsTotal,
    resetUser,
    resetAll,
};
