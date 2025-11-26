'use strict';

require('dotenv').config();
const ViberBot  = require('viber-bot');
const BotEvents = require('viber-bot').Events;
const TextMessage = require('viber-bot').Message.TextMessage;
const KeyboardMessage = require('viber-bot').Message.KeyboardMessage;
const https = require('https');
const fs = require('fs');

const SAMPLE_KEYBOARD = {
    "Type": "keyboard",
    "Revision": 1,
    "Buttons": [
        {
            "Columns": 3,
            "Rows": 2,
            "BgColor": "#e6f5ff",
            "ActionType": "reply",
            "ActionBody": "example_reply"
        }
    ]
};

const bot = new ViberBot({
    authToken: process.env.VIBER_AUTH_TOKEN,
    name: process.env.BOT_NAME || "EchoBot",
    avatar: process.env.BOT_AVATAR || "http://viber.com/avatar.jpg"
});

// BOT LOGIC
bot.on(BotEvents.MESSAGE_RECEIVED, (message, response) => {
    response.send([
        new TextMessage("Hello from your bot! 👋"),
        new KeyboardMessage(SAMPLE_KEYBOARD)
    ]);
});

// HTTPS server (keys must NOT be in repository)
const port  = process.env.PORT || 8443;
const webhookUrl = process.env.WEBHOOK_URL;

const httpsOptions = {
    key: fs.readFileSync(process.env.SSL_KEY_PATH || './keys/server.key'),
    cert: fs.readFileSync(process.env.SSL_CERT_PATH || './keys/server.crt'),
    ca: fs.readFileSync(process.env.SSL_CA_PATH || './keys/ca.pem')
};

https
    .createServer(httpsOptions, bot.middleware())
    .listen(port, () => {
        if (webhookUrl) {
            bot.setWebhook(webhookUrl);
            console.log('Webhook set to', webhookUrl);
        }
        console.log(`Viber bot listening on port ${port}`);
    });
