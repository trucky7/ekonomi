const fs = require('fs');

module.exports = {
    name: 'avla',
    async execute(message, args) {
        const dosyaYolu = './ekonomi.json';
        let veriler = JSON.parse(fs.readFileSync(dosyaYolu, 'utf8'));
        const userId = message.author.id;

        // Kullanıcı kaydı yoksa oluştur
        if (!veriler[userId]) {
            veriler[userId] = { para: 0, envanter: {} };
        }

        // Hayvanlar ve çıkma şansları
        const hayvanlar = [
            { isim: "🐭 Fare", sans: 50 },
            { isim: "🦊 Tilki", sans: 30 },
            { isim: "🦄 Tekboynuz", sans: 15 },
            { isim: "🐉 Ejderha", sans: 5 }
        ];

        // Rastgele seçim mantığı
        const rastgele = Math.random() * 100;
        let secilen = "";
        let toplamSans = 0;

        for (const hayvan of hayvanlar) {
            toplamSans += hayvan.sans;
            if (rastgele <= toplamSans) {
                secilen = hayvan.isim;
                break;
            }
        }

        // Envantere ekle
        veriler[userId].envanter[secilen] = (veriler[userId].envanter[secilen] || 0) + 1;

        // Dosyayı güncelle
        fs.writeFileSync(dosyaYolu, JSON.stringify(veriler, null, 4));

        message.reply(`🌲 Ormana daldın ve bir **${secilen}** yakaladın! \`!çanta\` yazarak görebilirsin.`);
    }
};