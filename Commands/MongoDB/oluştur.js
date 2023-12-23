const { ChatInputCommandInteraction } = require('discord.js');
const db = require('../../Schemas/deneme');

module.exports = {
    subCommand: 'mongodb.oluştur',
    /**
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction) {
        await db.create({
            Guild: interaction.guild.id,
            Test: true
        });

        await interaction.reply({ content: `Database'e kaydettim.` });
    },
};