const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const { token } = require('./config.json');

const intentler = Object.values(GatewayIntentBits);
const partiallar = Object.values(Partials);

const client = new Client({
    intents: intentler,
    partials: partiallar,
});

client.events = new Collection();
client.subCommands = new Collection();
client.commands = new Collection();

const { loadEvents } = require('./Handlers/eventHandler');
loadEvents(client);

client.login(token);
