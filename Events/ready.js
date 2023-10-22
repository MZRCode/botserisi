const { ActivityType } = require('discord.js');
const { loadCommands } = require('../Handlers/commandHandler');

module.exports = {
    name: 'ready',
    once: true,
    async execute(client) {
        console.log(`${client.user.username} ismi ile giriş yaptım!`);
        client.user.setStatus('idle');
        client.user.setActivity({ name: 'Bot Yapma Serisi', type: ActivityType.Watching });

        loadCommands(client);
    },
};
