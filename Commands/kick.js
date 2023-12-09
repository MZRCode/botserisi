const { ChatInputCommandInteraction, Client, SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  cooldown: 5,
  permissions: [PermissionFlagsBits.SendMessages, PermissionFlagsBits.ViewChannel, PermissionFlagsBits.EmbedLinks, PermissionFlagsBits.KickMembers],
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



/*const { SlashCommandBuilder, PermissionFlagsBits, ChatInputCommandInteraction, EmbedBuilder } = require("discord.js");
const DataBase = require("../../Schemas/Infractions");
  
  module.exports = {
    data: new SlashCommandBuilder()
      .setName("kick")
      .setDescription("Bir Üyeyi Sunucudan Atma")
      .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
      .setDMPermission(false)
      .addUserOption((options) => options
          .setName("kullanıcı")
          .setDescription("Atılacak Üyeyi Seçin")
          .setRequired(true))
      .addStringOption((options) => options
          .setName("sebep")
          .setDescription("Bu Atmanın Nedenini Belirtin")
          .setMaxLength(512)),
    async execute(interaction) {
      const { options, guild, member, user } = interaction
  
      const target = options.getMember("kullanıcı");
      const reason = options.getString("sebep") || "Belirtilmemiş";
  
      const errorsArray = [];
  
      const dmEmbed = new EmbedBuilder()
        .setAuthor({ name: `Atıldı!`, iconURL: guild.iconURL() })
        .setColor("#406da2")
        .setDescription(
          [
            `**${guild.name}** Sunucusundan Atıldın!`,
            `Sebep: **${reason}**`,
            `\n**Uygulayan Yetkili:** ${member}`
          ].join("\n")
        )
        .setFooter({ text: `Unity | ${user.username}`, iconURL: guild.iconURL() })
        .setTimestamp();
  
      const errorsEmbed = new EmbedBuilder()
        .setAuthor({ name: "Aşağıdaki Sebeb Nedeniyle Üye Uyarılamadı" })
        .setColor("Red");
  
      if (!target)
        return interaction.reply({ embeds: [errorsEmbed.setDescription("Üye büyük olasılıkla sunucudan ayrıldı")], ephermeral: true });
  
      if (member.roles.highest.postion < target.roles.highest.postion)
        errorsArray.push("Seçilen kullanıcı sizden daha yüksek bir role sahip!");
  
      if (errorsArray.length)
        return interaction.reply({ embeds: [errorsEmbed.setDescription(errorsArray.join("\n"))], ephermeral: true });
  
      target.send({ embeds: [dmEmbed] });
      target.kick({ reason: reason }).catch((err) => {
        interaction.reply({ embeds: [errorsEmbed.setDescription("Alışılmadık bir hata nedeniyle kullanıcı atılamadı!")] });
        return console.log("kick.js'de hata oluştu", err);
      });
  
      const newInfractionsObject = {
        Type: "Kick",
        IssuerID: member.id,
        IssuerTag: member.user.username,
        Reason: reason,
        Date: Date.now(),
      };
  
      let userData = await DataBase.findOne({ Guild: guild.id, User: target.id });
      if (!userData)
        userData = await DataBase.create({
          Guild: guild.id,
          User: target.id,
          Infractions: [newInfractionsObject],
        });
      else
        userData.Infractions.push(newInfractionsObject) &&
          (await userData.save());
  
      const successEmbed = new EmbedBuilder()
        .setAuthor({ name: `Attıldı!`, iconURL: guild.iconURL() })
        .setColor("#406da2")
        .setDescription(
          [
            `Atılan Kullanıcı: ${target}`,
            `Sebep: **${reason}**`,
            `\n**Uygulayan Yetkili:** ${member}`,
            `**Yetkili Ceza Puanı Toplam**: ***${userData.Infractions.length}* Oldu**`
          ].join("\n")
        )
        .setFooter({ text: `Unity | ${user.username}`, iconURL: guild.iconURL() })
        .setTimestamp();
  
    return interaction.reply({ embeds: [successEmbed] });
  },
};*/