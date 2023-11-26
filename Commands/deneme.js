const { ChatInputCommandInteraction, SlashCommandBuilder, AttachmentBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('test')
        .setDescription('Deneme komutu')
        .setDMPermission(false),
    /**
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction) {

        // const attachment = new AttachmentBuilder('https://images-ext-2.discordapp.net/external/7DxQHIERGMlvOuYWene3BmjOkhuZ4B-icVwrTgOGfoE/%3Fsize%3D512/https/cdn.discordapp.com/avatars/701518625760346172/d1f8a012b96e726c9d3ddce3c77427d0.webp', { name: 'Unity.png', description: 'Deneme' }).setSpoiler(true);

        // const attachment = new AttachmentBuilder('unityCoin.png', { name: 'Unity.png', description: 'Deneme' }).setSpoiler(true);
        // .setFile('unityCoin.png')
        // .setDescription('Bu bir örnek dosyadır.')
        // .setName('Unity')
        // .setSpoiler(true)

        // const attachment = new AttachmentBuilder('./unityCoin.png')
        //     .setDescription('Deneme bir açıklama!')
        //     .setName('unity.png')
        //     .setSpoiler(true)

        interaction.reply({ files: [attachment] })
    },
};