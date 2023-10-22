const { Interaction, Client } = require("discord.js");

module.exports = {
    name: 'interactionCreate',
    /**
     * @param {Interaction} interaction
     * @param {Client} client
     */
    async execute(interaction, client) {
        if (!interaction.isCommand()) return;

        const command = client.commands.get(interaction.commandName);
        if (!command) return interaction.reply({ content: 'Bu komut şuanda çalışmıyor!', ephemeral: true });

        try {
            await command.execute(interaction, client);
        } catch (e) {
            await interaction.reply({ content: 'Bu komut şuanda çalışmıyor!', ephemeral: true });
        };
    },
};