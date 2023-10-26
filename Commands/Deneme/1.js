const { ChatInputCommandInteraction } = require('discord.js');

module.exports = {
    subCommand: 'deneme.1',
    /**
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction) {
        return interaction.channel.send('Alt komut başarıyla çalıştı!');
    },
};