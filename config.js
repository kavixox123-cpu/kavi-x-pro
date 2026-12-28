const fs = require('fs');
if (fs.existsSync('config.env')) require('dotenv').config({ path: './config.env' });

function convertToBool(text, fault = 'true') {
    return text === fault ? true : false;
}
module.exports = {
SESSION_ID: process.env.SESSION_ID || "XHM7Ltmo4njcwva3yrao+lAomYY0it95xI6/1Ubp/7ib/V5aaWC9iTbTuhM+bYzF4HKh6wc/QTQxyycW87g9FQ==",
ALIVE_IMG: process.env.ALIVE_IMG || "https://github.com/DANUWA-MD/DANUWA-MD/blob/main/images/DANUWA-MD.png?raw=true",
ALIVE_MSG: process.env.ALIVE_MSG || "*Hello👋 KAVI X PRO  Is Alive Now😍*",
BOT_OWNER: '94774970675',  // Replace with the owner's phone number



};
