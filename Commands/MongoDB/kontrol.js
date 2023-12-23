const { ChatInputCommandInteraction, SlashCommandBuilder, Client } = require('discord.js');
const db = require('../../Schemas/deneme');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('mongodb-kontrol')
        .setDescription('deneme')
        .setDMPermission(false),
    /**
     * @param {ChatInputCommandInteraction} interaction
     * @param {Client} client
     */
    async execute(interaction, client) {
        const data = await db.findOne({
            Guild: interaction.guild.id
        });

        if (data) {
            await interaction.reply({ content: `${data.Guild} ID'si ile database'de mevcut.` });
        } else {
            await interaction.reply({ content: `Database'de "${interaction.guild.id}" bulunmuyor!` });
        };
    },
};