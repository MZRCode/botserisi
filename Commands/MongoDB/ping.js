const { ChatInputCommandInteraction, SlashCommandBuilder, Client } = require('discord.js');
const db = require('../../Schemas/deneme');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('mongodb-güncelle')
        .setDescription('deneme')
        .setDMPermission(false),
    /**
     * @param {ChatInputCommandInteraction} interaction
     * @param {Client} client
     */
    async execute(interaction, client) {
        const başlangiç = Date.now();

        await db.findOne({ Guild: guild.id });

        const bitiş = Date.now();

        const ping = bitiş - başlangiç;

        await interaction.reply({ content: `Database ping: **${ping}ms**`, ephemeral: true });
    },
};