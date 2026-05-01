const fs = require('fs');

module.exports = {
    name: 'cf',
    async execute(message, args) {
        const dosyaYolu = './ekonomi.json';
        
        // Veritabanı dosyasını kontrol et ve oku
        if (!fs.existsSync(dosyaYolu)) {
            fs.writeFileSync(dosyaYolu, JSON.stringify({}, null, 4));
        }
        let veriler = JSON.parse(fs.readFileSync(dosyaYolu, 'utf8'));
        const userId = message.author.id;

        // Kullanıcı kaydı yoksa oluştur
        if (!veriler[userId]) {
            veriler[userId] = { para: 0, envanter: {}, sonGunluk: 0 };
        }

        // Argüman kontrolleri (Seçim ve Miktar)
        const secim = args[0] ? args[0].toLowerCase() : null;
        const miktarArgs = args[1];
        
        // Geçerli seçimler listesi
        const gecerliSecimler = ['yazı', 'tura', 'y', 't'];

        if (!secim || !gecerliSecimler.includes(secim)) {
            return message.reply("⚠️ Lütfen geçerli bir seçim yap! Örn: `!cf yazı 100` veya `!cf t 50`.");
        }

        const miktar = parseInt(miktarArgs);
        if (!miktar || isNaN(miktar) || miktar <= 0) {
            return message.reply(`⚠️ Lütfen bahis miktarını gir! Örn: \`!cf ${secim} 100\`.`);
        }

        if (veriler[userId].para < miktar) {
            return message.reply(`❌ Cebinde o kadar ZulumCoin yok! Mevcut bakiyen: **${veriler[userId].para}**`);
        }

        // --- Yazı/Tura Mantığı ---
        // Kullanıcının girdisini normalize et (y -> yazı, t -> tura)
        const normalizeSecim = (secim === 'y' || secim === 'yazı') ? 'yazı' : 'tura';
        
        // Rastgele sonuç (%50 şans)
        const rastgeleDeğer = Math.random();
        const sonuc = rastgeleDeğer < 0.5 ? 'yazı' : 'tura';
        const kazandiMi = normalizeSecim === sonuc;
        
        // Emoji belirleme
        const emoji = sonuc === 'yazı' ? '🟡' : '⚪'; // Yazı sarı, Tura beyaz emoji

        // Bakiyeyi güncelle
        if (kazandiMi) {
            veriler[userId].para += miktar;
            message.reply({
                embeds: [{
                    color: 0x00FF00, // Yeşil (Kazanma)
                    description: `${emoji} | Sonuç: **${sonuc.toUpperCase()}**! Seçimin: **${normalizeSecim.toUpperCase()}**.\nTebrikler, **${miktar}** ZulumCoin kazandın!`
                }]
            });
        } else {
            veriler[userId].para -= miktar;
            message.reply({
                embeds: [{
                    color: 0xFF0000, // Kırmızı (Kaybetme)
                    description: `${emoji} | Sonuç: **${sonuc.toUpperCase()}**... Seçimin: **${normalizeSecim.toUpperCase()}**.\nÜzgünüm, **${miktar}** ZulumCoin kaybettin.`
                }]
            });
        }

        // Verileri dosyaya kaydet
        fs.writeFileSync(dosyaYolu, JSON.stringify(veriler, null, 4));
    }
};