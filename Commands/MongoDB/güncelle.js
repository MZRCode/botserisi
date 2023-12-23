const { ChatInputCommandInteraction } = require('discord.js');
const db = require('../../Schemas/deneme');

module.exports = {
    subCommand: 'mongodb.güncelle',
    /**
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction) {
        const data = await db.findOneAndUpdate({
            Guild: interaction.guild.id,
            Test: false
        });

        if (data) {
            await interaction.reply({ content: `"${data.Guild}" ID'li yazısı ve "${data.Test}" ile database'de mevcuttu, artık bunu **Test** kısmındaki veriyi "false" olarak güncelledim.` });
            await data.save();
        } else {
            await interaction.reply({ content: `Database'de "${interaction.guild.id}" bulunmuyor!` });
        };
    },
};