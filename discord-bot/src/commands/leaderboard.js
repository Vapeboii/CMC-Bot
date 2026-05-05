const { getAllUsers } = require('../database/db');

module.exports = {
    name: 'leaderboard',
    description: 'Show the top users ranked by balance',
    async execute(message) {
        try {
            const users = (await getAllUsers()).slice(0, 10);

            if (!users.length) {
                return message.reply('No users have added money yet.');
            }

            const medals = ['🥇', '🥈', '🥉'];
            const lines = await Promise.all(
                users.map(async (user, index) => {
                    const rank = medals[index] || `**#${index + 1}**`;
                    const total = parseFloat(user.balance);
                    const payout = (total * 0.8).toFixed(2);
                    let tag;
                    try {
                        const discordUser = await message.client.users.fetch(user.userId);
                        tag = discordUser.username;
                    } catch {
                        tag = `User ${user.userId}`;
                    }
                    return `${rank} ${tag} — $${payout} (80% of $${total.toFixed(2)})`;
                })
            );

            message.reply(`**💰 Leaderboard — Top ${users.length} Users**\n\n${lines.join('\n')}`);
        } catch (error) {
            console.error(error);
            message.reply('There was an error retrieving the leaderboard. Please try again later.');
        }
    },
};
