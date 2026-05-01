const fs = require('fs');

module.exports = {
    name: 'slot',
    async execute(message, args) {
        const dosyaYolu = './ekonomi.json';
        let veriler = JSON.parse(fs.readFileSync(dosyaYolu, 'utf8'));
        const userId = message.author.id;

        if (!veriler[userId]) veriler[userId] = { para: 0, envanter: {} };

        const miktar = parseInt(args[0]);
        if (!miktar || miktar <= 0) return message.reply("⚠️ Miktar gir! Örn: `!slot 100`.");
        if (veriler[userId].para < miktar) return message.reply("❌ Paran yetersiz!");

        // 3 Emoji ile 3x3x3 = 27 ihtimal vardır. 
        // 3'lü eşleşme ihtimali 3/27 yani tam olarak 9'da 1'dir.
        const slotlar = ["💎", "🍎", "⭐"];
        
        const s1 = slotlar[Math.floor(Math.random() * slotlar.length)];
        const s2 = slotlar[Math.floor(Math.random() * slotlar.length)];
        const s3 = slotlar[Math.floor(Math.random() * slotlar.length)];

        let mesaj = await message.reply(`🎰 Slot dönüyor...\n\n[ ⬛ | ⬛ | ⬛ ]`);

        setTimeout(async () => {
            let sonucMesaj = "";
            let kazanc = 0;

            // 9'da 1 ihtimalle 3'ü de aynı gelir
            if (s1 === s2 && s2 === s3) {
                kazanc = miktar * 4; // 9 kerede 1 kazandığı için 4 katı ödül idealdir
                veriler[userId].para += kazanc;
                sonucMesaj = `🎉 **TEBRİKLER!** 3'lü eşleşme! **${kazanc} ZulumCoin** kazandın!`;
            } else {
                veriler[userId].para -= miktar;
                sonucMesaj = `💀 **Kaybettin.** Giden: **${miktar} ZulumCoin**.`;
            }

            fs.writeFileSync(dosyaYolu, JSON.stringify(veriler, null, 4));
            await mesaj.edit(`🎰 Slot sonuçları:\n\n[ ${s1} | ${s2} | ${s3} ]\n\n${sonucMesaj}`);
        }, 1000);
    }
};