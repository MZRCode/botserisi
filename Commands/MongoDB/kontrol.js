const { ChatInputCommandInteraction } = require('discord.js');
const db = require('../../Schemas/deneme');

module.exports = {
    subCommand: 'mongodb.kontrol',
    /**
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction) {
        const data = await db.findOne({
            Guild: interaction.guild.id
        });

        if (data) {
            await interaction.reply({ content: `${data.Guild} ID'si ve **${data.Test}** verisi ile database'de mevcut.` });
        } else {
            await interaction.reply({ content: `Database'de "${interaction.guild.id}" bulunmuyor!` });
        };
    },
};