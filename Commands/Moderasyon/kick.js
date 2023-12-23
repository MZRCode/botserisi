const { ChatInputCommandInteraction, SlashCommandBuilder, Client, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('kick')
        .setDescription('Bir üyeyi sunucudan atarsınız')
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
        .setDMPermission(false)
        .addUserOption(option => option
            .setName('üye')
            .setDescription('Hangi üyeyi sunucudan atmak istiyor sunuz?')
            .setRequired(true))
        .addStringOption(option => option
            .setName('sebep')
            .setDescription('Neden sunucudan atıyorsun?')
            .setRequired(false)),
    /**
     * @param {ChatInputCommandInteraction} interaction
     * @param {Client} client
     */
    async execute(interaction, client) {
        const { options, guild, member } = interaction;

        const üye = options.getMember('üye');
        const sebep = options.getString('sebep') || 'Belirtilmedi!';

        try {
            if (!guild.members.fetch(üye.id)) return interaction.reply({ content: 'Bu üye sunucuda yok!', ephemeral: true });
            if (üye.id === member.id) return interaction.reply({ content: 'Kendini sunucudan atamazsın!', ephemeral: true });
            if (üye.id === client.user.id) return interaction.reply({ content: 'Beni, benim komutum ile sunucudan atamazsın!', ephemeral: true });
            if (!üye.kickable) return interaction.reply({ content: 'Bu üyeyi sunucudan atamam!', ephemeral: true });
            if (üye.roles.highest.position >= member.roles.highest.position) return interaction.reply({ content: 'Etiketlediğiniz üye sizden daha yüksek bir role sahip!', ephemeral: true });

            await üye.kick({ reason: sebep });
            await interaction.reply({ content: `${üye.user} başarıyla sunucudan atıldı! Sebep: **${sebep}**`, ephemeral: false });
        } catch (error) {
            return interaction.reply({ content: 'Bu üye sunucuda bulunmuyor!', ephemeral: true });
        };
    },
};