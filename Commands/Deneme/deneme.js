const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('deneme')
        .setDescription('Açıklama')
        .setDMPermission(false)
        .addSubcommand(options => options
            .setName('1')
            .setDescription('1. alt komut'))
}