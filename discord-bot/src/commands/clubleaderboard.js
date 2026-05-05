const { Pool } = require('pg');
const { getAllUsersTotal, getAllClubsTotal } = require('../database/db');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
});

async function getAllClubs() {
    const result = await pool.query(
        'SELECT name, balance FROM clubs WHERE balance > 0 ORDER BY balance DESC'
    );
    return result.rows;
}

module.exports = {
    name: 'clubleaderboard',
    description: 'Show all clubs ranked by balance',
    async execute(message) {
        try {
            const clubs = await getAllClubs();

            if (!clubs.length) {
                return message.reply('No clubs have added money yet.');
            }

            const [allUsersTotal, allClubsTotal] = await Promise.all([getAllUsersTotal(), getAllClubsTotal()]);
            const medals = ['🥇', '🥈', '🥉'];

            const lines = clubs.map((club, index) => {
                const rank = medals[index] || `**#${index + 1}**`;
                const total = parseFloat(club.balance);
                let payout;

                if (club.name === 'cerberus') {
                    payout = ((total * 0.90) + (allUsersTotal * 0.10) + (allClubsTotal * 0.10)).toFixed(2);
                    return `${rank} **${club.name}** — $${payout} *(90% own + 10% all users + 10% all clubs)*`;
                } else {
                    payout = (total * 0.8).toFixed(2);
                    return `${rank} **${club.name}** — $${payout} (80% of $${total.toFixed(2)})`;
                }
            });

            message.reply(`**🏆 Club Leaderboard**\n\n${lines.join('\n')}`);
        } catch (error) {
            console.error(error);
            message.reply('There was an error retrieving the club leaderboard. Please try again later.');
        }
    },
};
