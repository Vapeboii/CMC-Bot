const { getAllUsersTotal, getAllClubsTotal } = require('../database/db');
const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
});

async function getCerberusTotal() {
    const result = await pool.query(
        "SELECT COALESCE(balance, 0) AS balance FROM clubs WHERE name = 'cerberus'"
    );
    return result.rows.length > 0 ? parseFloat(result.rows[0].balance) : 0;
}

module.exports = {
    name: 'total',
    description: 'Show total added money across all users and clubs',
    async execute(message) {
        try {
            const [allUsersTotal, allClubsTotal, cerberusTotal] = await Promise.all([
                getAllUsersTotal(),
                getAllClubsTotal(),
                getCerberusTotal(),
            ]);

            const grandTotal = allUsersTotal + allClubsTotal + cerberusTotal;

            message.reply(
                '**💵 Total Added Money**\n\n' +
                `👤 All users: $${allUsersTotal.toFixed(2)}\n` +
                `🏛️ Cerberus: $${cerberusTotal.toFixed(2)}\n` +
                `🏆 All other clubs: $${allClubsTotal.toFixed(2)}\n` +
                `━━━━━━━━━━━━━━\n` +
                `**Grand total: $${grandTotal.toFixed(2)}**`
            );
        } catch (error) {
            console.error(error);
            message.reply('There was an error retrieving the totals. Please try again later.');
        }
    },
};
