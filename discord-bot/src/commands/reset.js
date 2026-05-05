const { resetUser, resetAll } = require('../database/db');
const { resetClub } = require('./club');

module.exports = {
    name: 'reset',
    description: 'Reset a user or club balance, or reset everything',
    async execute(message, args) {
        const target = (args[0] || '').toLowerCase();

        if (!target) {
            return message.reply(
                'Reset commands:\n' +
                '`!reset @user` — Reset a specific user\'s balance\n' +
                '`!reset club <name>` — Reset a specific club\'s balance\n' +
                '`!reset all` — Reset ALL users and clubs'
            );
        }

        if (target === 'all') {
            try {
                await resetAll();
                message.reply('✅ All user and club balances have been reset to $0.');
            } catch (error) {
                console.error(error);
                message.reply('There was an error resetting all balances. Please try again later.');
            }

        } else if (target === 'club') {
            const clubName = args[1];
            if (!clubName) {
                return message.reply('Please provide a club name. Usage: `!reset club <name>`');
            }
            try {
                const found = await resetClub(clubName);
                if (!found) {
                    return message.reply(`No club named **${clubName}** was found.`);
                }
                message.reply(`✅ **${clubName}** balance has been reset to $0.`);
            } catch (error) {
                console.error(error);
                message.reply('There was an error resetting the club balance. Please try again later.');
            }

        } else {
            const mentioned = message.mentions.users.first();
            if (!mentioned) {
                return message.reply('Please mention a user or use `!reset club <name>` for clubs.\nUsage: `!reset @user`');
            }
            try {
                const found = await resetUser(mentioned.id);
                if (!found) {
                    return message.reply(`No balance record found for **${mentioned.username}**.`);
                }
                message.reply(`✅ **${mentioned.username}**'s balance has been reset to $0.`);
            } catch (error) {
                console.error(error);
                message.reply('There was an error resetting the user balance. Please try again later.');
            }
        }
    },
};
