const { Interaction, Client } = require('discord.js');

module.exports = {
    name: 'interactionCreate',
    /**
     * @param {Interaction} interaction
     * @param {Client} client
     */
    async execute(interaction, client) {
        if (!interaction.isCommand()) return;

        const command = client.commands.get(interaction.commandName);
        if (!command) return interaction.reply({ content: 'Bu komut şuanda kapalı!', ephemeral: true });

        try {
            const subCommand = interaction.options.getSubcommand(false);
            if (subCommand) {
                const subCommandFile = client.subCommands.get(`${interaction.commandName}.${subCommand}`);
                if (!subCommandFile) return interaction.reply({ content: 'Böyle bir komut bulunmuyor!', ephemeral: true });
                subCommandFile.execute(interaction, client);
            } else command.execute(interaction, client);
        } catch (error) {
            console.warn(error);
            await interaction.reply({ content: 'Bu komutu kullanırken bir hataya rastladım! Hata: ' + error, ephemeral: true });
        };
    },
};
