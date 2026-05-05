const { getPayout } = require('../database/db');

module.exports = {
    name: 'balance',
    description: 'Check your current balance (80% of total added money)',
    async execute(message) {
        const userId = message.author.id;

        try {
            const total = await getPayout(userId);
            const balance = (total * 0.8).toFixed(2);
            message.reply(`Your current balance is $${balance} (80% of $${total.toFixed(2)} total added).`);
        } catch (error) {
            console.error(error);
            message.reply('There was an error retrieving your balance. Please try again later.');
        }
    },
};
