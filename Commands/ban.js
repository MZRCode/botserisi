const { ChatInputCommandInteraction, Client, SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Etiketlenen kullanıcıyı sunucudan yasaklar')
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .setDMPermission(false)
    .addUserOption(option => option
      .setName('kullanıcı')
      .setDescription('Yasaklancak kullanıcı')
      .setRequired(true))
    .addStringOption(option => option
      .setName('sebep')
      .setDescription('Neden yasaklıyorsun?')
      .setRequired(false)),
  /**
   * @param {ChatInputCommandInteraction} interaction
   * @param {Client} client
   */
  async execute(interaction, client) {
    const { member, options, guild } = interaction;

    const kullanıcı = options.getMember('kullanıcı');
    const sebep = options.getString('sebep');

    try {
      if (!guild.members.fetch(kullanıcı.id)) return interaction.reply({ content: 'Bu kullanıcı sunucuda değil!', ephemeral: true });
      if (kullanıcı.id === member.id) return interaction.reply({ content: 'Kendini yasaklayamazsın!', ephemeral: true });
      if (kullanıcı.id === client.user.id) return interaction.reply({ content: 'Beni benle banlıyamazsın!', ephemeral: true });
      if (!kullanıcı.bannable) return interaction.reply({ content: 'Etiketlediğiniz üyeyi banlayamam!', ephemeral: true });
      if (kullanıcı.roles.highest.postion >= member.roles.highest.postion) return interaction.reply({ content: 'Etiketlediğiniz üye sizden daha yüksek bir role sahip!', ephemeral: true });

      kullanıcı.ban({ reason: sebep });
      const mzrEmbed = new EmbedBuilder()
        .setAuthor({ name: `${kullanıcı.user.username} (${kullanıcı.user.id})`, iconURL: kullanıcı.user.displayAvatarURL() })
        .setDescription(`**${kullanıcı.user.username}** isimli kullanıcıyı **${sebep || 'belirtilmedi'}** sebebiyle banladım!`)
        .setColor('Red')
        .setTimestamp()
        .setFooter({ text: `Banlayan yetkili: ${member.user.username}`, iconURL: member.displayAvatarURL() })
      await interaction.reply({ embeds: [mzrEmbed], ephemeral: false });
    } catch (error) {
      return interaction.reply({ content: 'Kullanıcı sunucuda yok!', ephemeral: true })
    };
  },
};
