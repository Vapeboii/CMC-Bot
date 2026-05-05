const { Pool } = require('pg');
const { getAllUsersTotal, getAllClubsTotal } = require('../database/db');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
});

async function addClubMoney(name, amount) {
    await pool.query(
        `INSERT INTO clubs (name, balance) VALUES ($1, $2)
         ON CONFLICT (name) DO UPDATE SET balance = clubs.balance + $2`,
        [name.toLowerCase(), amount]
    );
}

async function getClubData(name) {
    const result = await pool.query(
        'SELECT name, balance FROM clubs WHERE name = $1',
        [name.toLowerCase()]
    );
    return result.rows.length > 0 ? result.rows[0] : null;
}

async function resetClub(name) {
    const result = await pool.query(
        'UPDATE clubs SET balance = 0 WHERE name = $1',
        [name.toLowerCase()]
    );
    return result.rowCount > 0;
}

module.exports = {
    name: 'club',
    description: 'Club money management commands (no Discord ID required)',
    async execute(message, args) {
        const subcommand = (args[0] || '').toLowerCase();

        if (subcommand === 'add') {
            const clubName = args[1];
            const amount = parseFloat(args[2]);

            if (!clubName) {
                return message.reply('Please provide a club name. Usage: `!club add <name> <amount>`');
            }
            if (isNaN(amount) || amount <= 0) {
                return message.reply('Please provide a valid amount. Usage: `!club add <name> <amount>`');
            }

            try {
                await addClubMoney(clubName, amount);
                message.reply(`Successfully added $${amount.toFixed(2)} to **${clubName}**.`);
            } catch (error) {
                console.error(error);
                message.reply('There was an error adding money. Please try again later.');
            }

        } else if (subcommand === 'balance') {
            const clubName = args[1];

            if (!clubName) {
                return message.reply('Please provide a club name. Usage: `!club balance <name>`');
            }

            try {
                const data = await getClubData(clubName);
                if (!data || !data.balance) {
                    return message.reply(`No balance found for **${clubName}**.`);
                }

                if (clubName.toLowerCase() === 'cerberus') {
                    const [allUsersTotal, allClubsTotal] = await Promise.all([getAllUsersTotal(), getAllClubsTotal()]);
                    const balance = (parseFloat(data.balance) * 0.90) + (allUsersTotal * 0.10) + (allClubsTotal * 0.10);
                    message.reply(
                        `**Cerberus** balance: $${balance.toFixed(2)}\n` +
                        `*(90% of $${parseFloat(data.balance).toFixed(2)} own + 10% of $${allUsersTotal.toFixed(2)} all users + 10% of $${allClubsTotal.toFixed(2)} all clubs)*`
                    );
                } else {
                    const balance = (parseFloat(data.balance) * 0.8).toFixed(2);
                    message.reply(`**${clubName}** balance: $${balance} (80% of $${parseFloat(data.balance).toFixed(2)} total added).`);
                }
            } catch (error) {
                console.error(error);
                message.reply('There was an error retrieving the balance. Please try again later.');
            }

        } else if (subcommand === 'payout') {
            const clubName = args[1];

            if (!clubName) {
                return message.reply('Please provide a club name. Usage: `!club payout <name>`');
            }

            try {
                const data = await getClubData(clubName);
                if (!data || !data.balance) {
                    return message.reply(`No payout information found for **${clubName}**.`);
                }

                if (clubName.toLowerCase() === 'cerberus') {
                    const [allUsersTotal, allClubsTotal] = await Promise.all([getAllUsersTotal(), getAllClubsTotal()]);
                    const payout = (parseFloat(data.balance) * 0.90) + (allUsersTotal * 0.10) + (allClubsTotal * 0.10);
                    message.reply(
                        `**Cerberus** payout: $${payout.toFixed(2)}\n` +
                        `*(90% of $${parseFloat(data.balance).toFixed(2)} own + 10% of $${allUsersTotal.toFixed(2)} all users + 10% of $${allClubsTotal.toFixed(2)} all clubs)*`
                    );
                } else {
                    const payout = (parseFloat(data.balance) * 0.8).toFixed(2);
                    message.reply(`**${clubName}** payout: $${payout} (80% of $${parseFloat(data.balance).toFixed(2)} total added).`);
                }
            } catch (error) {
                console.error(error);
                message.reply('An error occurred while retrieving payout information.');
            }

        } else {
            message.reply(
                'Club commands:\n' +
                '`!club add <name> <amount>` — Add money to a club\n' +
                '`!club balance <name>` — Check a club\'s balance\n' +
                '`!club payout <name>` — Get a club\'s payout\n\n' +
                '*Cerberus payout = 90% of its own total + 10% of all users\' combined money*'
            );
        }
    },
    resetClub,
};
