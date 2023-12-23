const { ChatInputCommandInteraction, SlashCommandBuilder, Client } = require('discord.js');
const db = require('../../Schemas/deneme');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('mongodb-oluştur')
        .setDescription('deneme')
        .setDMPermission(false),
    /**
     * @param {ChatInputCommandInteraction} interaction
     * @param {Client} client
     */
    async execute(interaction, client) {
        await db.create({
            Guild: interaction.guild.id
        });

        await interaction.reply({ content: `Database'e kaydettim.` });
    },
};