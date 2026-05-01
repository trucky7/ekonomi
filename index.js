require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Token Kontrolü (Railway'de hata almamak için)
const token = process.env.TOKEN;
if (!token) {
    console.error("❌ HATA: TOKEN bulunamadı! Railway panelinden Variables kısmına ekleyin.");
    process.exit(1);
}

client.commands = new Collection();
const cooldowns = new Collection();
const prefix = "!";

// Komut Yükleyici
const commandFiles = fs.readdirSync('./komutlar').filter(file => file.endsWith('.js'));
for (const file of commandFiles) {
    const command = require(`./komutlar/${file}`);
    client.commands.set(command.name, command);
}

client.once('ready', (c) => {
    console.log(`✅ Bot Aktif ve Railway üzerinde çalışıyor: ${c.user.tag}`);
});

client.on('messageCreate', async message => {
    if (!message.content.startsWith(prefix) || message.author.bot) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();
    const command = client.commands.get(commandName);

    if (!command) return;

    // Cooldown ve Execute kısımları aynı kalacak...
    try {
        await command.execute(message, args);
    } catch (error) {
        console.error("Hata:", error);
    }
});

client.login(token);