const { ChatInputCommandInteraction } = require('discord.js');
const db = require('../../Schemas/deneme');

module.exports = {
    subCommand: 'mongodb.ping',
    /**
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction) {
        const başlangiç = Date.now();

        await db.findOne({ Guild: interaction.guild.id });

        const bitiş = Date.now();

        const ping = bitiş - başlangiç;

        await interaction.reply({ content: `Database ping: **${ping}ms**` });
    },
};