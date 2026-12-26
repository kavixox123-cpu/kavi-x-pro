const fs = require('fs');
if (fs.existsSync('config.env')) require('dotenv').config({ path: './config.env' });

function convertToBool(text, fault = 'true') {
    return text === fault ? true : false;
}
module.exports = {
SESSION_ID: process.env.SESSION_ID || "0cJgGIzC#5RAQgGT_7juiDLrffg2U1PoaGbe-y5iJBOJPZApErQw",
ALIVE_IMG: process.env.ALIVE_IMG || "https://github.com/DANUWA-MD/DANUWA-MD/blob/main/images/DANUWA-MD.png?raw=true",
ALIVE_MSG: process.env.ALIVE_MSG || "*Hello👋 KAVI X PRO  Is Alive Now😍*",
BOT_OWNER: '94776121326',  // Replace with the owner's phone number



};
