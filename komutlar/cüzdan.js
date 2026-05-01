const fs = require('fs');

module.exports = {
    name: 'cüzdan',
    async execute(message, args) {
        const dosyaYolu = './ekonomi.json';
        const veriler = JSON.parse(fs.readFileSync(dosyaYolu, 'utf8'));
        const user = veriler[message.author.id];

        const bakiye = user ? user.para : 0;

        message.reply({
            embeds: [{
                color: 0xFFA500, // Turuncu renk
                title: `💰 ${message.author.username} Kullanıcısının Cüzdanı`,
                description: `Şu anki bakiyen: **${bakiye} ZulumCoin**`,
                footer: { text: "Zulum Guard Ekonomi Sistemi" }
            }]
        });
    }
};