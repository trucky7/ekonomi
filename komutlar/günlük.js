const fs = require('fs');

module.exports = {
    name: 'günlük',
    async execute(message, args) {
        const dosyaYolu = './ekonomi.json';
        
        // 1. Dosya var mı kontrol et, yoksa boş bir obje oluştur
        if (!fs.existsSync(dosyaYolu)) {
            fs.writeFileSync(dosyaYolu, JSON.stringify({}, null, 4));
        }

        let veriler = JSON.parse(fs.readFileSync(dosyaYolu, 'utf8'));
        const userId = message.author.id;

        // 2. Kullanıcı kaydı yoksa temel yapıyı kur
        if (!veriler[userId]) {
            veriler[userId] = { para: 0, envanter: {}, sonGunluk: 0 };
        }

        const simdi = Date.now();
        const beklemeSuresi = 24 * 60 * 60 * 1000; 
        const sonGunluk = veriler[userId].sonGunluk || 0;

        // 3. Zaman kontrolü
        if (simdi - sonGunluk < beklemeSuresi) {
            const kalanSure = beklemeSuresi - (simdi - sonGunluk);
            const saat = Math.floor(kalanSure / (1000 * 60 * 60));
            const dakika = Math.floor((kalanSure % (1000 * 60 * 60)) / (1000 * 60));
            
            return message.reply(`⏰ Günlük ödülünü zaten aldın! Tekrar almak için **${saat} saat ${dakika} dakika** beklemelisin.`);
        }

        // 4. Ödülü ver ve kaydet
        const odul = Math.floor(Math.random() * 2001) + 1000;
        veriler[userId].para = (veriler[userId].para || 0) + odul;
        veriler[userId].sonGunluk = simdi;

        try {
            fs.writeFileSync(dosyaYolu, JSON.stringify(veriler, null, 4));
            
            return message.reply({
                embeds: [{
                    color: 0xFFD700,
                    title: "🎁 Günlük Ödül Alındı!",
                    description: `Hesabına **${odul} ZulumCoin** eklendi!\nToplam Paran: **${veriler[userId].para}**`,
                    footer: { text: "Yarın tekrar gelmeyi unutma!" }
                }]
            });
        } catch (err) {
            console.error("Dosya yazma hatası:", err);
            return message.reply("❌ Ödül verilirken bir hata oluştu.");
        }
    }
};