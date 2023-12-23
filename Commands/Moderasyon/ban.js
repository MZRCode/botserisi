const { ChatInputCommandInteraction, SlashCommandBuilder, Client, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ban')
        .setDescription('Bir üyeyi banlarsınız')
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
        .setDMPermission(false)
        .addUserOption(option => option
            .setName('üye')
            .setDescription('Hangi üyeyi banlamak istiyor sunuz?')
            .setRequired(true))
        .addStringOption(option => option
            .setName('sebep')
            .setDescription('Neden banlıyorsun?')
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
            if (üye.id === member.id) return interaction.reply({ content: 'Kendini banlayamazsın!', ephemeral: true });
            if (üye.id === client.user.id) return interaction.reply({ content: 'Beni, benim komutum ile banlıyamazsın!', ephemeral: true });
            if (!üye.bannable) return interaction.reply({ content: 'Bu üyeyi banlayamam!', ephemeral: true });
            if (üye.roles.highest.position >= member.roles.highest.position) return interaction.reply({ content: 'Etiketlediğiniz üye sizden daha yüksek bir role sahip!', ephemeral: true });

            await üye.ban({ reason: sebep });
            await interaction.reply({ content: `${üye.user} başarıyla banlandı! Sebep: **${sebep}**`, ephemeral: false });
        } catch (error) {
            console.log(error);
            return interaction.reply({ content: 'Bu üye sunucuda bulunmuyor!', ephemeral: true });
        };
    },
};