const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const { token } = require('./config.json');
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
connect(client.config.DatabaseURL, {
}).then(() => console.log('Database Hazır ✅'));

client.login(token);
