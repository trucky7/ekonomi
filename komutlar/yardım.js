module.exports = {
    name: 'menü',
    async execute(message, args) {
        const prefix = "!"; // Kullandığın prefix

        const helpEmbed = {
            color: 0x5865F2,
            title: '🛠️ Zulum Guard - Komut Listesi',
            description: `Zulum Guard ekonomi ve güvenlik botuna hoş geldin! İşte kullanabileceğin komutlar:`,
            fields: [
                {
                    name: '💰 Ekonomi Komutları',
                    value: `\`${prefix}cüzdan\` - Bakiyeni kontrol edersin.\n\`${prefix}günlük\` - 24 saatte bir rastgele ödül alırsın.\n\`${prefix}avla\` - Hayvan avlayarak para kazanırsın.\n\`${prefix}sat\` - Avladığın hayvanları paraya çevirirsin.\n\`${prefix}sıralama\` - Sunucunun en zenginlerini görürsün.`,
                },
                {
                    name: '🎰 Kumar Oyunları',
                    value: `\`${prefix}bj <miktar>\` - OwO tarzı Blackjack oynarsın.\n\`${prefix}cf <yazı/tura> <miktar>\` - Yazı tura atarsın.\n\`${prefix}slot <miktar>\` - Şansını slot makinesinde denersin.`,
                },
                {
                    name: '⚙️ Sistem',
                    value: `**Yavaş Mod:** Spamı önlemek için her komut arasında 5 saniye bekleme süresi vardır.`,
                }
            ],
            footer: {
                text: 'Zulum Guard - Gelişmiş Ekonomi Botu',
                icon_url: message.client.user.displayAvatarURL()
            },
            timestamp: new Date()
        };

        message.reply({ embeds: [helpEmbed] });
    }
};