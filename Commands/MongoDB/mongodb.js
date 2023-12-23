const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('mongodb')
        .setDescription('Mongodb rehberi')
        .setDMPermission(false)
        .addSubcommand(options => options
            .setName('oluştur')
            .setDescription('Database e ekle'))
        .addSubcommand(options => options
            .setName('sil')
            .setDescription('Database den sil'))
        .addSubcommand(options => options
            .setName('kontrol')
            .setDescription('Databasede arama yap'))
        .addSubcommand(options => options
            .setName('güncelle')
            .setDescription('Databasedeki bir veriyi güncelle'))
        .addSubcommand(options => options
            .setName('ping')
            .setDescription('Databasede ping hesabı yap'))
}