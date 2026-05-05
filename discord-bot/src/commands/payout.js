const { getUserData } = require('../database/db');

module.exports = {
    name: 'payout',
    description: 'Retrieve your payout (80% of total added money).',
    async execute(message) {
        const userId = message.author.id;

        try {
            const userData = await getUserData(userId);
            if (!userData || !userData.balance) {
                return message.reply('You do not have any payout information available.');
            }

            const total = userData.balance;
            const payout = (total * 0.8).toFixed(2);
            message.reply(`Your payout is $${payout} (80% of $${total.toFixed(2)} total added).`);
        } catch (error) {
            console.error(error);
            message.reply('An error occurred while retrieving your payout information.');
        }
    },
};
