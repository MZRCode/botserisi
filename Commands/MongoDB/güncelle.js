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
        const data = await db.findOneAndUpdate({
            Guild: interaction.guild.id
        });

        if (data) {
            await interaction.reply({ content: `"${data.Guild}" ID'li yazısı ile database'de mevcuttu, artık bunu "MZR Development" yazısı olarak değiştirdim.` });
        } else {
            await interaction.reply({ content: `Database'de "${interaction.guild.id}" bulunmuyor!` });
        };
    },
};