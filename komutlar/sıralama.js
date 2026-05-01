const fs = require('fs');

module.exports = {
    name: 'sıralama',
    async execute(message, args) {
        const dosyaYolu = './ekonomi.json';
        if (!fs.existsSync(dosyaYolu)) return message.reply("Henüz kimse para kazanmamış!");

        const veriler = JSON.parse(fs.readFileSync(dosyaYolu, 'utf8'));
        
        // Verileri diziye çevir ve paraya göre büyükten küçüğe sırala
        const siraliListe = Object.keys(veriler)
            .map(id => ({ id, para: veriler[id].para || 0 }))
            .sort((a, b) => b.para - a.para)
            .slice(0, 10); // İlk 10 kişi

        if (siraliListe.length === 0) return message.reply("Sıralama listesi boş!");

        let aciklama = "";
        for (let i = 0; i < siraliListe.length; i++) {
            const user = await message.client.users.fetch(siraliListe[i].id).catch(() => null);
            const isim = user ? user.username : "Bilinmeyen Kullanıcı";
            aciklama += `**${i + 1}.** ${isim} — \`${siraliListe[i].para}\` 💰\n`;
        }

        message.reply({
            embeds: [{
                color: 0x5865F2,
                title: "🏆 ZULUM GUARD - En Zenginler Listesi",
                description: aciklama || "Henüz veri yok.",
                timestamp: new Date(),
                footer: { text: "Zenginlik bir seçimdir..." }
            }]
        });
    }
};