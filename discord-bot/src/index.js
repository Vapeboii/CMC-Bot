const { Client, GatewayIntentBits } = require('discord.js');
const { token } = require('./config');
const addMoneyCommand = require('./commands/addmoney');
const payoutCommand = require('./commands/payout');
const balanceCommand = require('./commands/balance');
const clubCommand = require('./commands/club');
const leaderboardCommand = require('./commands/leaderboard');
const resetCommand = require('./commands/reset');
const helpCommand = require('./commands/help');
const clubLeaderboardCommand = require('./commands/clubleaderboard');
const totalCommand = require('./commands/total');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

client.once('clientReady', () => {
    console.log(`Logged in as ${client.user.tag}!`);
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    const args = message.content.split(' ');
    const command = args.shift().toLowerCase();

    if (command === '!addmoney') {
        await addMoneyCommand.execute(message, args);
    } else if (command === '!payout') {
        await payoutCommand.execute(message, args);
    } else if (command === '!balance') {
        await balanceCommand.execute(message, args);
    } else if (command === '!club') {
        await clubCommand.execute(message, args);
    } else if (command === '!leaderboard') {
        await leaderboardCommand.execute(message, args);
    } else if (command === '!reset') {
        await resetCommand.execute(message, args);
    } else if (command === '!help') {
        await helpCommand.execute(message, args);
    } else if (command === '!clubleaderboard') {
        await clubLeaderboardCommand.execute(message, args);
    } else if (command === '!total') {
        await totalCommand.execute(message, args);
    }
});

client.login(token);
