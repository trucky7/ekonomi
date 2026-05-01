const fs = require('fs');

module.exports = {
    name: 'çanta',
    async execute(message, args) {
        const dosyaYolu = './ekonomi.json';
        const veriler = JSON.parse(fs.readFileSync(dosyaYolu, 'utf8'));
        const user = veriler[message.author.id];

        if (!user || !user.envanter || Object.keys(user.envanter).length === 0) {
            return message.reply("🎒 Çantan şu an bomboş! `!avla` komutuyla bir şeyler yakala.");
        }

        let envanterListesi = "";
        for (const [hayvan, miktar] of Object.entries(user.envanter)) {
            envanterListesi += `${hayvan}: **${miktar}** adet\n`;
        }

        message.reply({
            embeds: [{
                color: 0x00AE86, // Yeşilimsi renk
                title: `🎒 ${message.author.username} Kullanıcısının Çantası`,
                description: `**Toplanan Hayvanlar:**\n${envanterListesi}`,
                footer: { text: "Satmak için: !sat <hayvan_adı>" }
            }]
        });
    }
};