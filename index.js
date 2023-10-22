const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const { token } = require('./config.json');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildIntegrations,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.MessageContent,
    ],
    partials: [
        Partials.User,
        Partials.Message,
        Partials.GuildMember,
    ],
});

client.commands = new Collection();
client.events = new Collection();

const { loadEvents } = require('./Handlers/eventHandler');
loadEvents(client);

client.login(token);
