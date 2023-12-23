const { ChatInputCommandInteraction, SlashCommandBuilder } = require('discord.js');
const db = require('../../Schemas/deneme');

module.exports = {
    subCommand: 'mongodb.sil',
    /**
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction) {
        await db.findOneAndDelete({
            Guild: interaction.guild.id
        });

        await interaction.reply({ content: `Database'den sildim.` });
    },
};