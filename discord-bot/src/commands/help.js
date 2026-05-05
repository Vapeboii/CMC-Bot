module.exports = {
    name: 'help',
    description: 'List all available commands',
    async execute(message) {
        message.reply(
            '**📋 Bot Commands**\n\n' +
            '**User**\n' +
            '`!addmoney <amount>` — Add money to your account\n' +
            '`!addmoney @user <amount>` — Add money to another user\'s account\n' +
            '`!balance` — Check your balance (80% of total)\n' +
            '`!payout` — Check your payout (80% of total)\n\n' +
            '**Club**\n' +
            '`!club add <name> <amount>` — Add money to a club\n' +
            '`!club balance <name>` — Check a club\'s balance\n' +
            '`!club payout <name>` — Check a club\'s payout\n\n' +
            '**Cerberus (special)**\n' +
            '`!club balance cerberus` — 90% of Cerberus total + 10% of all users\' money\n' +
            '`!club payout cerberus` — Same as above\n\n' +
            '**Leaderboard**\n' +
            '`!leaderboard` — Top 10 users by balance\n' +
            '`!clubleaderboard` — All clubs ranked by balance\n' +
            '`!total` — Total added money across all users and clubs\n\n' +
            '**Reset**\n' +
            '`!reset @user` — Reset a user\'s balance to $0\n' +
            '`!reset club <name>` — Reset a club\'s balance to $0\n' +
            '`!reset all` — Reset every user and club to $0'
        );
    },
};
