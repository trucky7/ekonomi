const fs = require('fs');

module.exports = {
    name: 'gönder',
    async execute(message, args) {
        const dosyaYolu = './ekonomi.json';
        let veriler = JSON.parse(fs.readFileSync(dosyaYolu, 'utf8'));
        
        const gonderenId = message.author.id;
        const hedefKullanici = message.mentions.users.first();
        const miktar = parseInt(args[1]);

        // 1. Kontrol: Kullanıcı birini etiketledi mi?
        if (!hedefKullanici) {
            return message.reply("⚠️ Lütfen para göndermek istediğin kişiyi etiketle! Örn: `!gönder @kullanıcı 100`.");
        }

        const aliciId = hedefKullanici.id;

        // 2. Kontrol: Kendi kendine para gönderme
        if (gonderenId === aliciId) {
            return message.reply("🤔 Kendi kendine para gönderemezsin, cüzdanın zaten aynı!");
        }

        // 3. Kontrol: Miktar geçerli mi?
        if (!miktar || miktar <= 0) {
            return message.reply("⚠️ Lütfen gönderilecek geçerli bir miktar gir!");
        }

        // 4. Kontrol: Gönderenin parası yetiyor mu?
        if (!veriler[gonderenId] || veriler[gonderenId].para < miktar) {
            return message.reply(`❌ Yetersiz bakiye! Şu anki paran: **${veriler[gonderenId] ? veriler[gonderenId].para : 0} ZulumCoin**.`);
        }

        // Alıcı kaydı yoksa oluştur
        if (!veriler[aliciId]) {
            veriler[aliciId] = { para: 0, envanter: {} };
        }

        // İşlemi gerçekleştir
        veriler[gonderenId].para -= miktar;
        veriler[aliciId].para += miktar;

        // Verileri kaydet
        fs.writeFileSync(dosyaYolu, JSON.stringify(veriler, null, 4));

        message.reply(`✅ **${hedefKullanici.username}** adlı kullanıcıya **${miktar} ZulumCoin** başarıyla gönderildi! 💸`);
    }
};