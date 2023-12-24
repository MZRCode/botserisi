const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const { token, mongoURL } = require('./config.json');
const mongo = require('mongoose');
mongo.set('strictQuery', false);

const intentler = Object.values(GatewayIntentBits);
const partiallar = Object.values(Partials);

const client = new Client({
    intents: intentler,
    partials: partiallar,
});

client.events = new Collection();
client.commands = new Collection();
client.subCommands = new Collection();

const { loadEvents } = require('./Handlers/eventHandler');
loadEvents(client);

const { connect } = require('mongoose');
connect(mongoURL, {
}).then(() => console.log('Database Hazır ✅'));

// Fetch
(async () => {
    const veri = await fetch('https://discord.com/api/v10/users/@me/guilds', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bot ${token}`,
        },
        params: {
            limit: 2,
        },
    })

    const data = await veri.json();

    if (veri.ok === 200) {
        console.log('Başarılı!');
    } else {
        console.log('İstek başarısız!');
    };

    console.log(data);
})();

// Axios
const axios = require('axios');

(async () => {
  try {
    const res = await axios.get('https://discord.com/api/v10/users/@me/guilds', {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bot ${token}`,
      },
      params: {
        limit: 2, // İlk 2 sunucuyu getir
      },
    });

    console.log('Başarılı!');
    console.log(res.data); // Sunucu bilgileri
  } catch (error) {
    console.error('İstek başarısız!');
    console.error(error);
  }
})();

client.login(token);
