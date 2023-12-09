const { ChatInputCommandInteraction, Client, SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Etiketlenen kullanıcıyı sunucudan atar')
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .setDMPermission(false)
    .addUserOption(option => option
      .setName('kullanıcı')
      .setDescription('Atılacak kullanıcıyı etiketle')
      .setRequired(true))
    .addStringOption(option => option
      .setName('sebep')
      .setDescription('Neden atıyorsun?')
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
      if (kullanıcı.id === member.id) return interaction.reply({ content: 'Kendini atamazsın!', ephemeral: true });
      if (kullanıcı.id === client.user.id) return interaction.reply({ content: 'Beni kullanarak beni atamazsın!', ephemeral: true });
      if (!kullanıcı.kickable) return interaction.reply({ content: 'Etiketlediğiniz üyeyi atamam!', ephemeral: true });
      if (kullanıcı.roles.highest.postion >= member.roles.highest.postion) return interaction.reply({ content: 'Etiketlediğiniz üye sizden daha yüksek bir role sahip!', ephemeral: true });

      kullanıcı.kick({ reason: sebep });
      const mzrEmbed = new EmbedBuilder()
        .setAuthor({ name: `${kullanıcı.user.username} (${kullanıcı.user.id})`, iconURL: kullanıcı.user.displayAvatarURL() })
        .setDescription(`**${kullanıcı.user.username}** isimli kullanıcıyı **${sebep || 'belirtilmedi'}** sebebiyle sunucudan attım!`)
        .setColor('Red')
        .setTimestamp()
        .setFooter({ text: `Sunucudan atan yetkili: ${member.user.username}`, iconURL: member.displayAvatarURL() })
      await interaction.reply({ embeds: [mzrEmbed], ephemeral: false });
    } catch (error) {
      return interaction.reply({ content: 'Kullanıcı sunucuda yok!', ephemeral: true })
    };
  },
};
