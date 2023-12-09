const { ChatInputCommandInteraction, Client, SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  cooldown: 5,
  permissions: [PermissionFlagsBits.SendMessages, PermissionFlagsBits.ViewChannel, PermissionFlagsBits.EmbedLinks, PermissionFlagsBits.BanMembers],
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



/*const { SlashCommandBuilder, PermissionFlagsBits, ChatInputCommandInteraction, EmbedBuilder } = require("discord.js");
const DataBase = require("../../Schemas/Infractions");
  
module.exports = {
    data: new SlashCommandBuilder()
      .setName("ban")
      .setDescription("Bir Üyeyi Yasakla")
      .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
      .setDMPermission(false)
      .addUserOption((options) => options
          .setName("kullanıcı")
          .setDescription("Yasaklanacak Üyeyi Seçin")
          .setRequired(true))
      .addStringOption((options) => options
          .setName("sebep")
          .setDescription("Bu Yasağın Nedenini Belirtin")
          .setMaxLength(512)
          .setRequired(true)),
    async execute(interaction) {
      const { options, guild, member, user } = interaction;
  
      const target = options.getMember("kullanıcı");
      const reason = options.getString("sebep");
  
      const errorsArray = [];
  
      const dmEmbed = new EmbedBuilder()
        .setAuthor({ name: `Banlandı!`, iconURL: guild.iconURL() })
        .setColor("#406da2")
        .setThumbnail("https://cdn.discordapp.com/attachments/924703188588834877/1081564823575347350/Banned.gif")
        .setDescription(
          [
            `**${interaction.guild.name}** Sunucusundan Banlandın!`,
            `Sebep: **${reason}**`,
            `\n**Uygulayan Yetkili:** ${member}`,
            `**Toplam Ceza Puanı Silindi**`
          ].join("\n")
        )
        .setFooter({ text: `Unity | ${user.username}`, iconURL: guild.iconURL() })
        .setTimestamp()
  
      const errorsEmbed = new EmbedBuilder()
        .setAuthor({ name: "Aşağıdaki Sebeb Nedeniyle Üye Uyarılamadı" })
        .setColor("Red");
  
      if (!target)
        return interaction.reply({ embeds: [ errorsEmbed.setDescription("Üye büyük olasılıkla sunucudan ayrıldı.") ], ephermeral: true }).catch(() => {});
  
      if (!target.manageable || !target.moderatable)
        errorsArray.push("Seçilen kullanıcı bu bot tarafından banlanamaz!");
  
      if (member.roles.highest.postion < target.roles.highest.postion)
        errorsArray.push("Seçilen kullanıcı sizden daha yüksek bir role sahip!");
  
      if (errorsArray.length)
        return interaction.reply({ embeds: [errorsEmbed.setDescription(errorsArray.join("\n"))], ephermeral: true }).catch(() => {});
  
      try {
      target.send({ embeds: [dmEmbed] });
      } catch (error) {
        return;
      };
      target.ban({ reason: reason }).catch((err) => {
        interaction.reply({ embeds: [errorsEmbed.setDescription("Alışılmadık bir hata nedeniyle kullanıcı atılamadı!")] });
        return console.log("ban.js'de hata oluştu", err);
      });
  
      let userData = await DataBase.findOneAndDelete({
        Guild: guild.id,
        User: target.id,
      });
      if (!userData) {  
      const successEmbed = new EmbedBuilder()
        .setAuthor({ name: `Banlandı!`, iconURL: guild.iconURL() })
        .setColor("#406da2")
        .setThumbnail("https://cdn.discordapp.com/attachments/924703188588834877/1081564823575347350/Banned.gif")
        .setDescription(
          [
            `Yasaklanna Üye: ${target}`,
            `Sebep: **${reason}**`,
            `\n**Uygulayan Yetkili:** ${member}`,
            `**Toplam Ceza Puanı Silindi**`
          ].join("\n")
        )
        .setFooter({ text: `Unity Bot | ${interaction.user.username}`, iconURL: guild.iconURL() });
      return interaction.reply({ embeds: [successEmbed] }).catch(() => {});
    };
  },
};*/