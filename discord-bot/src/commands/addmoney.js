const db = require('../database/db');

module.exports = {
    name: 'addmoney',
    description: 'Add money to your own or another user\'s account',
    async execute(message, args) {
        let targetUser;
        let amount;

        const mentioned = message.mentions.users.first();

        if (mentioned) {
            targetUser = mentioned;
            amount = parseFloat(args[1]);
        } else {
            targetUser = message.author;
            amount = parseFloat(args[0]);
        }

        if (isNaN(amount) || amount <= 0) {
            return message.reply(
                'Please provide a valid amount.\n' +
                'Usage: `!addmoney <amount>` or `!addmoney @user <amount>`'
            );
        }

        try {
            await db.addMoney(targetUser.id, amount);
            const isSelf = targetUser.id === message.author.id;
            message.reply(
                isSelf
                    ? `Successfully added $${amount.toFixed(2)} to your account.`
                    : `Successfully added $${amount.toFixed(2)} to **${targetUser.username}**'s account.`
            );
        } catch (error) {
            console.error('Database error:', error);
            return message.reply('There was an error adding money. Please try again later.');
        }
    },
};
