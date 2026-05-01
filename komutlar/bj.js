const fs = require('fs');

module.exports = {
    name: 'bj',
    async execute(message, args) {
        const dosyaYolu = './ekonomi.json';
        let veriler = JSON.parse(fs.readFileSync(dosyaYolu, 'utf8'));
        const userId = message.author.id;

        if (!veriler[userId]) veriler[userId] = { para: 0, envanter: {} };

        const miktar = parseInt(args[0]);
        if (!miktar || isNaN(miktar) || miktar <= 0) return message.reply("⚠️ Bahis miktarını gir! Örn: `!bj 100`.");
        if (veriler[userId].para < miktar) return message.reply("❌ Yetersiz bakiye!");

        // Kart Görselleri ve Değerleri
        const kartlar = {
            "A": { emoji: "🅰️", deger: 11 },
            "2": { emoji: "2️⃣", deger: 2 },
            "3": { emoji: "3️⃣", deger: 3 },
            "4": { emoji: "4️⃣", deger: 4 },
            "5": { emoji: "5️⃣", deger: 5 },
            "6": { emoji: "6️⃣", deger: 6 },
            "7": { emoji: "7️⃣", deger: 7 },
            "8": { emoji: "8️⃣", deger: 8 },
            "9": { emoji: "9️⃣", deger: 9 },
            "10": { emoji: "🔟", deger: 10 },
            "J": { emoji: "🤴", deger: 10 },
            "Q": { emoji: "👸", deger: 10 },
            "K": { emoji: "👑", deger: 10 }
        };

        const deste = Object.keys(kartlar);

        const puanHesapla = (el) => {
            let puan = el.reduce((acc, kart) => acc + kartlar[kart].deger, 0);
            let asSayisi = el.filter(k => k === "A").length;
            while (puan > 21 && asSayisi > 0) {
                puan -= 10;
                asSayisi--;
            }
            return puan;
        };

        const elGoster = (el) => el.map(k => kartlar[k].emoji).join(" ");

        let oyuncuEl = [deste[Math.floor(Math.random() * deste.length)], deste[Math.floor(Math.random() * deste.length)]];
        let botEl = [deste[Math.floor(Math.random() * deste.length)], deste[Math.floor(Math.random() * deste.length)]];

        let mesaj = await message.reply({
            embeds: [{
                color: 0x2F3136,
                title: "🃏 Zulum Blackjack",
                fields: [
                    { name: "Senin Elin", value: `${elGoster(oyuncuEl)}\nToplam: **${puanHesapla(oyuncuEl)}**`, inline: true },
                    { name: "Botun Eli", value: `${kartlar[botEl[0]].emoji} ❓\nToplam: **?**`, inline: true }
                ],
                footer: { text: "Hit için 'h', Stand için 's' yaz." }
            }]
        });

        const filter = m => m.author.id === userId && ["h", "s"].includes(m.content.toLowerCase());
        const collector = message.channel.createMessageCollector({ filter, time: 30000 });

        collector.on('collect', async m => {
            if (m.content.toLowerCase() === 'h') {
                oyuncuEl.push(deste[Math.floor(Math.random() * deste.length)]);
                let p = puanHesapla(oyuncuEl);
                if (p > 21) return collector.stop('bust');
                
                await mesaj.edit({
                    embeds: [{
                        color: 0x2F3136,
                        title: "🃏 Zulum Blackjack",
                        fields: [
                            { name: "Senin Elin", value: `${elGoster(oyuncuEl)}\nToplam: **${p}**`, inline: true },
                            { name: "Botun Eli", value: `${kartlar[botEl[0]].emoji} ❓`, inline: true }
                        ]
                    }]
                });
            } else {
                collector.stop('stand');
            }
        });

        collector.on('end', (collected, reason) => {
            let oPuan = puanHesapla(oyuncuEl);
            let bPuan = puanHesapla(botEl);

            if (reason === 'bust') {
                veriler[userId].para -= miktar;
                mesaj.edit({ embeds: [{ color: 0xFF0000, title: "💥 BUST!", description: `${elGoster(oyuncuEl)}\n21'i geçtin! **${miktar}** ZulumCoin kaybettin.` }] });
            } else if (reason === 'stand') {
                while (bPuan < 17) {
                    botEl.push(deste[Math.floor(Math.random() * deste.length)]);
                    bPuan = puanHesapla(botEl);
                }
                
                let sonuc, renk;
                if (bPuan > 21 || oPuan > bPuan) {
                    veriler[userId].para += miktar;
                    sonuc = `🎉 **Kazandın!** +${miktar} ZulumCoin`;
                    renk = 0x00FF00;
                } else if (bPuan > oPuan) {
                    veriler[userId].para -= miktar;
                    sonuc = `💀 **Kaybettin!** -${miktar} ZulumCoin`;
                    renk = 0xFF0000;
                } else {
                    sonuc = `🤝 **Berabere!**`;
                    renk = 0xFFFF00;
                }
                
                mesaj.edit({
                    embeds: [{
                        color: renk,
                        title: "🏁 Oyun Sonucu",
                        fields: [
                            { name: "Sen", value: `${elGoster(oyuncuEl)}\n(**${oPuan}**)`, inline: true },
                            { name: "Bot", value: `${elGoster(botEl)}\n(**${bPuan}**)`, inline: true }
                        ],
                        description: sonuc
                    }]
                });
            }
            fs.writeFileSync(dosyaYolu, JSON.stringify(veriler, null, 4));
        });
    }
};