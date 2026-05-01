const fs = require('fs');

module.exports = {
    name: 'sat',
    async execute(message, args) {
        const dosyaYolu = './ekonomi.json';
        let veriler = JSON.parse(fs.readFileSync(dosyaYolu, 'utf8'));
        const userId = message.author.id;

        if (!veriler[userId] || !veriler[userId].envanter) {
            return message.reply("🎒 Çantan zaten bomboş!");
        }

        const fiyatlar = {
            "🐭 Fare": 50,
            "🦊 Tilki": 150,
            "🦄 Tekboynuz": 500,
            "🐉 Ejderha": 2000
        };

        const input = args[0] ? args[0].toLowerCase() : null;

        if (!input) return message.reply("⚠️ Ne satmak istiyorsun? Örn: `!sat fare` veya `!sat hepsi`.");

        // 1. Durum: Hepsi
        if (input === 'hepsi' || input === 'all') {
            let toplamKazanc = 0;
            for (const [hayvan, miktar] of Object.entries(veriler[userId].envanter)) {
                if (fiyatlar[hayvan]) {
                    toplamKazanc += fiyatlar[hayvan] * miktar;
                }
            }
            if (toplamKazanc === 0) return message.reply("❌ Satacak değerli bir şeyin yok.");
            
            veriler[userId].para += toplamKazanc;
            veriler[userId].envanter = {}; 
            fs.writeFileSync(dosyaYolu, JSON.stringify(veriler, null, 4));
            return message.reply(`💰 Her şeyi sattın! **${toplamKazanc} ZulumCoin** kazandın.`);
        }

        // 2. Durum: Kelime eşleştirme (Hata buradaydı, şimdi düzeldi)
        // Kullanıcının yazdığı kelime (fare) hangi hayvanın adında geçiyor?
        const hayvanAnahtari = Object.keys(fiyatlar).find(h => 
            h.toLowerCase().includes(input)
        );

        if (!hayvanAnahtari || !veriler[userId].envanter[hayvanAnahtari]) {
            return message.reply(`❌ Elinde **${input}** yok! \`!çanta\` yazarak neler olduğuna bakabilirsin.`);
        }

        const miktar = veriler[userId].envanter[hayvanAnahtari];
        const kazanc = fiyatlar[hayvanAnahtari] * miktar;

        veriler[userId].para += kazanc;
        delete veriler[userId].envanter[hayvanAnahtari];

        fs.writeFileSync(dosyaYolu, JSON.stringify(veriler, null, 4));
        message.reply(`✅ Tüm **${hayvanAnahtari}** hayvanlarını sattın: **${kazanc} ZulumCoin**!`);
    }
};